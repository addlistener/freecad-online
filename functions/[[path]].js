/**
 * Serve oversized engine blobs from R2 on the same origin so COEP stays happy.
 *
 * Virtastic nginx serves FreeCAD.data.gz with Content-Encoding: gzip so the
 * browser transparently inflates to the ~293 MiB package FreeCAD.js expects.
 * On Cloudflare Workers/Pages the same contract needs encodeBody: "manual"
 * (Kenton Varda / CF docs): otherwise CF either re-gzips already-gzipped bytes
 * or strips Content-Encoding and leaves fetch() with a raw 1f8b body.
 *
 * Ref: https://developers.cloudflare.com/workers/runtime-apis/response/
 *      https://stackoverflow.com/questions/64836479 (encodeBody: "manual")
 *      Virtastic infra/nginx.conf location = /FreeCAD.data.gz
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

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const name = url.pathname.replace(/^\//, "");

  if (!R2_KEYS.has(name)) {
    return context.next();
  }

  const obj = await context.env.ENGINE.get(name);
  if (!obj) {
    return new Response(`missing engine asset: ${name}`, { status: 404 });
  }

  const headers = new Headers();
  headers.set("Content-Type", TYPES[name] || "application/octet-stream");
  // no-transform: ask CF not to re-encode a body we already compressed.
  headers.set("Cache-Control", "public, max-age=31536000, immutable, no-transform");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Cross-Origin-Embedder-Policy", "require-corp");
  headers.set("Cross-Origin-Resource-Policy", "cross-origin");
  headers.set("X-Content-Type-Options", "nosniff");
  if (obj.etag) headers.set("ETag", obj.etag);

  const init = { headers, encodeBody: "manual" };

  if (name === "FreeCAD.data.gz") {
    headers.set("Content-Encoding", "gzip");
    headers.set("Vary", "Accept-Encoding");
    // Compressed wire size (matches Virtastic: Content-Length = gzip bytes).
    if (obj.size != null) headers.set("Content-Length", String(obj.size));
  } else if (obj.size != null) {
    headers.set("Content-Length", String(obj.size));
  }

  return new Response(obj.body, init);
}
