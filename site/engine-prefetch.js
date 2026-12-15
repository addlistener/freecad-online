// SPDX-License-Identifier: LGPL-2.1-or-later
// Prefetch FreeCAD engine blobs into Cache Storage so /freecad-gui.html boots from disk.
// Must stay aligned with freecad-gui.html __engineFetch (same cache name, URLs, gunzip).
(function (global) {
  'use strict';

  var ENGINE_CACHE = 'fcweb-engine';
  // Keep in sync with freecad-gui.html DATA_URL / WASM_URL (same strings → same Cache keys).
  var WASM_URL = 'FreeCAD.wasm';
  var DATA_URL = 'FreeCAD.data.gz?v=582212a415f6';
  var JS_URL = 'FreeCAD.js';

  var state = {
    status: 'idle', // idle | checking | downloading | ready | error
    label: '',
    got: 0,
    total: 0,
    error: null
  };
  var listeners = [];
  var started = false;
  var runPromise = null;

  function notify() {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](state); } catch (e) { /* ignore */ }
    }
  }

  function setState( partial ) {
    for (var k in partial) {
      if (Object.prototype.hasOwnProperty.call(partial, k)) state[k] = partial[k];
    }
    notify();
  }

  async function openCache() {
    try { return await caches.open(ENGINE_CACHE); } catch (e) { return null; }
  }

  async function gunzipIfNeeded(buf, label) {
    var head = new Uint8Array(buf, 0, Math.min(2, buf.byteLength));
    if (head[0] === 0x1f && head[1] === 0x8b && typeof DecompressionStream === 'function') {
      return await new Response(
        new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))
      ).arrayBuffer();
    }
    return buf;
  }

  async function fetchIntoCache(url, label, onBytes) {
    var c = await openCache();
    if (c) {
      try {
        var hit = await c.match(url);
        if (hit) {
          var cached = await hit.arrayBuffer();
          if (onBytes) onBytes(cached.byteLength, cached.byteLength, true);
          return { buf: cached, fromCache: true };
        }
      } catch (e) { /* fall through */ }
    }

    var res = await fetch(url);
    if (!res.ok) throw new Error(label + ': HTTP ' + res.status);

    var buf;
    if (res.body && res.body.getReader) {
      var reader = res.body.getReader();
      var chunks = [];
      var got = 0;
      for (;;) {
        var r = await reader.read();
        if (r.done) break;
        chunks.push(r.value);
        got += r.value.length;
        if (onBytes) onBytes(got, 0, false);
      }
      var out = new Uint8Array(got);
      var o = 0;
      for (var i = 0; i < chunks.length; i++) {
        out.set(chunks[i], o);
        o += chunks[i].length;
      }
      buf = out.buffer;
    } else {
      buf = await res.arrayBuffer();
      if (onBytes) onBytes(buf.byteLength, 0, false);
    }

    buf = await gunzipIfNeeded(buf, label);
    if (onBytes) onBytes(buf.byteLength, buf.byteLength, false);

    if (c) {
      try {
        await c.put(url, new Response(buf, {
          headers: { 'content-type': 'application/octet-stream' }
        }));
      } catch (e) { /* non-fatal */ }
    }
    return { buf: buf, fromCache: false };
  }

  // Editor keys relative URLs; Cache Storage match is exact. Populate both absolute
  // and relative keys so freecad-gui.html hits regardless of how it looks up.
  async function mirrorKey(fromUrl, toUrl) {
    if (fromUrl === toUrl) return;
    var c = await openCache();
    if (!c) return;
    try {
      var hit = await c.match(fromUrl);
      if (!hit) return;
      if (await c.match(toUrl)) return;
      await c.put(toUrl, hit.clone());
    } catch (e) { /* non-fatal */ }
  }

  async function warmJs() {
    try {
      // Small enough for HTTP cache; a no-cors-ish warm fetch is enough.
      await fetch(JS_URL, { credentials: 'same-origin' });
    } catch (e) { /* non-fatal */ }
  }

  async function run() {
    if (runPromise) return runPromise;
    started = true;
    runPromise = (async function () {
      setState({ status: 'checking', label: 'Checking editor cache…', got: 0, total: 0, error: null });

      try {
        var c = await openCache();
        var wasmHit = c && await c.match(WASM_URL);
        var dataHit = c && await c.match(DATA_URL);

        if (wasmHit && dataHit) {
          warmJs();
          setState({ status: 'ready', label: 'Editor ready — open when you are', got: 1, total: 1 });
          return;
        }

        setState({ status: 'downloading', label: 'Preparing editor…', got: 0, total: 0 });

        var wasmGot = 0;
        var dataGot = 0;
        // Nominal decoded sizes — progress bar only (same idea as freecad-gui.html).
        var NOMINAL = { wasm: 185 * 1048576, data: 293 * 1048576 };

        function report(fromCache) {
          var got = wasmGot + dataGot;
          var tot = NOMINAL.wasm + NOMINAL.data;
          var pct = Math.min(99, Math.round((got / tot) * 100));
          setState({
            status: 'downloading',
            label: fromCache ? 'Loading from local cache…' : ('Preparing editor… ' + pct + '%'),
            got: got,
            total: tot
          });
        }

        warmJs();

        await fetchIntoCache(WASM_URL, 'wasm', function (n, _t, cached) {
          wasmGot = n;
          report(cached);
        });

        await fetchIntoCache(DATA_URL, 'data', function (n, _t, cached) {
          dataGot = n;
          report(cached);
        });

        // Also store root-absolute keys so a match from /app still hits if base differs.
        await mirrorKey(WASM_URL, '/' + WASM_URL);
        await mirrorKey(DATA_URL, '/' + DATA_URL);

        setState({ status: 'ready', label: 'Editor ready — open when you are', got: 1, total: 1 });
      } catch (e) {
        setState({
          status: 'error',
          label: 'Could not pre-load editor (it will download when you open it)',
          error: String(e && e.message ? e.message : e)
        });
      }
    })();
    return runPromise;
  }

  function start(opts) {
    opts = opts || {};
    if (started) return runPromise;
    var delay = typeof opts.delayMs === 'number' ? opts.delayMs : 1800;

    function kick() { run(); }

    if (opts.immediate) {
      kick();
      return runPromise;
    }

    var armed = false;
    function arm() {
      if (armed) return;
      armed = true;
      kick();
    }

    // Idle delay, or first intent signal — whichever comes first.
    if (typeof requestIdleCallback === 'function') {
      requestIdleCallback(function () { setTimeout(arm, delay); }, { timeout: delay + 2000 });
    } else {
      setTimeout(arm, delay);
    }

    return {
      arm: arm,
      promise: function () { return runPromise; },
      getState: function () { return state; }
    };
  }

  function onChange(fn) {
    listeners.push(fn);
    try { fn(state); } catch (e) { /* ignore */ }
    return function () {
      listeners = listeners.filter(function (x) { return x !== fn; });
    };
  }

  global.fcwebEnginePrefetch = {
    start: start,
    run: run,
    onChange: onChange,
    getState: function () { return state; },
    urls: { wasm: WASM_URL, data: DATA_URL, js: JS_URL, cache: ENGINE_CACHE }
  };
})(typeof window !== 'undefined' ? window : self);
