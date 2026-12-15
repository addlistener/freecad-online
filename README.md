# freecad-online

Static FreeCAD-in-browser (Virtastic [freecad-web](https://github.com/Virtastic/freecad-web) v1.0.9) on **Cloudflare Pages + R2**.

**Not affiliated with or endorsed by the FreeCAD project.**

## Layout

| Path | Role |
|---|---|
| `web/` | Next.js landing (TS + Tailwind v4), `output: "export"` |
| `site/` | Pages output (landing build + editor shell + small wasm ≤25 MiB) + `_headers` |
| `engine/` | Large blobs → R2 (`FreeCAD.wasm`, `FreeCAD.data`, `gmsh.wasm`) |
| `functions/[[path]].js` | Same-origin proxy from R2 for those three files |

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
npm run deploy              # R2 upload + build:web + Pages deploy
```

Live: https://freecad.online  
Pages fallback: https://freecad-online.pages.dev

### Custom domain (dashboard — wrangler 无 CLI)

1. Cloudflare Dashboard → **Workers & Pages** → **freecad-online** → **Custom domains**
2. Add `freecad.online` / `www.freecad.online`
3. Let Pages create `CNAME → freecad-online.pages.dev` (or fix DNS first if another record owns the hostname)

Chrome / Edge 137+ required (JSPI).
