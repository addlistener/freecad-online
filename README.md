# freecad-online

Static FreeCAD-in-browser (Virtastic [freecad-web](https://github.com/Virtastic/freecad-web) v1.0.9) on **Cloudflare Workers (Assets + R2)**.

**Not affiliated with or endorsed by the FreeCAD project.**

## Layout

| Path | Role |
|---|---|
| `web/` | Next.js landing (TS + Tailwind v4), `output: "export"` |
| `site/` | Worker Assets (landing build + editor shell + small wasm ≤25 MiB) + `_headers` / `_redirects` |
| `engine/` | Large blobs → R2 (`FreeCAD.wasm`, `FreeCAD.data`, `gmsh.wasm`) |
| `src/worker.js` | Same-origin R2 proxy for engine files (COOP/COEP + gzip) |

## Landing

```bash
npm run dev:web             # next dev on :3000
npm run build:web           # next build → merge into site/
```

## Deploy

```bash
npm run login               # browser OAuth once
npm run pull-assets         # download release assets
npm run r2:create           # once
npm run deploy              # R2 upload + build:web + Worker deploy
npm run verify -- https://freecad.online
```

`wrangler.toml` routes `freecad.online/*` and `www.freecad.online/*` to this Worker. Engine responses include `X-Freecad-Engine: worker-r2`.

Live: https://freecad.online

Chrome / Edge 137+ required (JSPI).
