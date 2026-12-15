/**
 * freecad-online Worker
 *
 * Serves oversized engine blobs from R2 on the same origin so COEP stays happy.
 * Everything else is static assets under site/ (Workers Assets + _headers/_redirects).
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

/**
 * @param {Request} request
 * @param {{ ENGINE: R2Bucket, ASSETS: Fetcher }} env
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const name = url.pathname.replace(/^\//, "");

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

    // Fallback for non-asset / non-R2 paths (selective run_worker_first should
    // keep most traffic on Assets; this covers misrouted requests).
    return env.ASSETS.fetch(request);
  },
};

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

  const total = obj.size;
  // For ranged reads, R2 reports the full object size on .size and the
  // returned body is only the slice — Content-Length must be the slice.
  let contentLength = total;
  let status = 200;
  const headers = engineHeaders(name, obj, contentLength);

  if (range && typeof obj.size === "number") {
    // obj.range may be set by R2; fall back to request range.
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
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  headers.set("Cross-Origin-Resource-Policy", "cross-origin");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Accept-Ranges", "bytes");
  headers.set("X-Freecad-Engine", "worker-r2");
  if (obj.etag) headers.set("ETag", obj.etag);

  if (name === "FreeCAD.data.gz") {
    headers.set("Content-Encoding", "gzip");
    headers.set("Vary", "Accept-Encoding");
  }
  if (contentLength != null) headers.set("Content-Length", String(contentLength));
  return headers;
}
