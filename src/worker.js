/**
 * freecad-online Worker
 *
 * Single place for request logic:
 *   1. redirects (/app/ → /app)
 *   2. R2 engine blobs (FreeCAD.wasm / .data.gz / gmsh.wasm) with COOP/COEP + gzip
 *   3. everything else via ASSETS, with response headers applied here
 *
 * run_worker_first = true, so web/public/_headers and _redirects are NOT the
 * source of truth (Assets _headers do not apply to Worker-built responses).
 *
 * Virtastic nginx serves FreeCAD.data.gz with Content-Encoding: gzip so the
 * browser transparently inflates to the package size FreeCAD.js expects.
 * On Workers we need encodeBody: "manual" or CF re-gzips / strips encoding.
 *
 * Ref: https://developers.cloudflare.com/workers/runtime-apis/response/
 */

const R2_KEYS = new Set([
  "FreeCAD.wasm",
  "FreeCAD.data",
  "FreeCAD.data.gz",
  "gmsh.wasm",
]);

const TYPES = {
  "FreeCAD.wasm": "application/wasm",
  "FreeCAD.data": "application/octet-stream",
  "FreeCAD.data.gz": "application/octet-stream",
  "gmsh.wasm": "application/wasm",
};

/** JS (and wasm) that must load under a COEP:require-corp document — including
 *  emscripten pthread workers (`new Worker(FreeCAD.js)`). Missing COEP →
 *  ERR_BLOCKED_BY_RESPONSE and boot stuck on "1 left". */
const ISOLATED_SCRIPTS = new Set([
  "FreeCAD.js",
  "gmsh.js",
  "ccx.js",
  "ccx.wasm",
]);

/**
 * @param {Request} request
 * @param {{ ENGINE: R2Bucket, ASSETS: Fetcher }} env
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const name = path.replace(/^\//, "");

    // Trailing slash on the editor URL breaks emscripten's PACKAGE_PATH.
    if (path === "/app/") {
      return Response.redirect(new URL("/app", url).toString(), 301);
    }

    if (R2_KEYS.has(name)) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method Not Allowed", {
          status: 405,
          headers: { Allow: "GET, HEAD" },
        });
      }
      return serveEngine(
        env.ENGINE,
        name,
        request.method === "HEAD",
        request.headers.get("Range"),
      );
    }

    const asset = await env.ASSETS.fetch(request);
    return withSiteHeaders(path, name, asset);
  },
};

/**
 * Apply response headers for static assets. Landing (/) stays free of COEP
 * so fonts/embeds work; the editor shell and its worker-entry scripts get
 * full cross-origin isolation.
 *
 * @param {string} path
 * @param {string} name
 * @param {Response} asset
 */
function withSiteHeaders(path, name, asset) {
  const headers = new Headers(asset.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("X-Freecad-Via", "worker");

  if (path === "/app" || path === "/app.html") {
    setIsolation(headers);
  }

  if (path.endsWith(".wasm") || ISOLATED_SCRIPTS.has(name)) {
    if (path.endsWith(".wasm")) {
      headers.set("Content-Type", "application/wasm");
    }
    headers.set(
      "Cache-Control",
      "public, max-age=31536000, immutable",
    );
    setIsolation(headers);
  }

  if (name === "FreeCAD.data" || name === "FreeCAD.data.gz") {
    headers.set("Content-Type", "application/octet-stream");
    headers.set(
      "Cache-Control",
      name === "FreeCAD.data.gz"
        ? "public, max-age=31536000, immutable, no-transform"
        : "public, max-age=31536000, immutable",
    );
    headers.set("Cross-Origin-Resource-Policy", "cross-origin");
    if (name === "FreeCAD.data.gz") {
      headers.set("Content-Encoding", "gzip");
      headers.set("Vary", "Accept-Encoding");
    }
  }

  return new Response(asset.body, {
    status: asset.status,
    statusText: asset.statusText,
    headers,
  });
}

/** @param {Headers} headers */
function setIsolation(headers) {
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  headers.set("Cross-Origin-Resource-Policy", "cross-origin");
}

/**
 * @param {string | null} header
 * @returns {{ offset: number, length: number } | null}
 */
function parseBytesRange(header) {
  if (!header) return null;
  const m = /^bytes=(\d+)-(\d+)?$/i.exec(header.trim());
  if (!m) return null;
  const start = Number(m[1]);
  if (m[2] != null && m[2] !== "") {
    const end = Number(m[2]);
    if (end < start) return null;
    return { offset: start, length: end - start + 1 };
  }
  return { offset: start, length: undefined };
}

/**
 * @param {R2Bucket} bucket
 * @param {string} name
 * @param {boolean} headOnly
 * @param {string | null} rangeHeader
 */
async function serveEngine(bucket, name, headOnly, rangeHeader) {
  // HEAD: metadata only — avoid pulling multi‑hundred‑MB bodies for probes.
  if (headOnly) {
    const obj = await bucket.head(name);
    if (!obj) {
      return new Response(`missing engine asset: ${name}`, { status: 404 });
    }
    return new Response(null, {
      status: 200,
      headers: engineHeaders(name, obj, obj.size),
      encodeBody: "manual",
    });
  }

  const range = parseBytesRange(rangeHeader);
  const obj = range
    ? await bucket.get(name, { range })
    : await bucket.get(name);
  if (!obj) {
    return new Response(`missing engine asset: ${name}`, { status: 404 });
  }

  // For ranged reads, R2 reports the full object size on .size and the
  // returned body is only the slice — Content-Length must be the slice.
  let contentLength = obj.size;
  let status = 200;
  const headers = engineHeaders(name, obj, contentLength);

  if (range && typeof obj.size === "number") {
    const offset = obj.range?.offset ?? range.offset;
    const length =
      obj.range?.length ??
      range.length ??
      Math.max(0, obj.size - offset);
    contentLength = length;
    headers.set("Content-Length", String(contentLength));
    headers.set(
      "Content-Range",
      `bytes ${offset}-${offset + contentLength - 1}/${obj.size}`,
    );
    headers.set("Accept-Ranges", "bytes");
    status = 206;
  }

  return new Response(obj.body, { status, headers, encodeBody: "manual" });
}

/**
 * @param {string} name
 * @param {{ etag?: string, size?: number }} obj
 * @param {number | undefined} contentLength
 */
function engineHeaders(name, obj, contentLength) {
  const headers = new Headers();
  headers.set("Content-Type", TYPES[name] || "application/octet-stream");
  // no-transform: ask CF not to re-encode a body we already compressed.
  headers.set(
    "Cache-Control",
    "public, max-age=31536000, immutable, no-transform",
  );
  setIsolation(headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Accept-Ranges", "bytes");
  headers.set("X-Freecad-Engine", "worker-r2");
  headers.set("X-Freecad-Via", "worker");
  if (obj.etag) headers.set("ETag", obj.etag);

  if (name === "FreeCAD.data.gz") {
    headers.set("Content-Encoding", "gzip");
    headers.set("Vary", "Accept-Encoding");
  }
  if (contentLength != null) headers.set("Content-Length", String(contentLength));
  return headers;
}
