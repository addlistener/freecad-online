#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENG="$ROOT/engine"
BUCKET=freecad-online-engine
cd "$ENG"
for f in FreeCAD.wasm FreeCAD.data FreeCAD.data.gz gmsh.wasm; do
  [[ -f $f ]] || { echo "missing engine/$f — run npm run pull-assets first" >&2; exit 1; }
  ct=application/octet-stream
  [[ $f == *.wasm ]] && ct=application/wasm
  echo "upload $f -> r2://$BUCKET/$f"
  # FreeCAD.data.gz is pre-compressed; Content-Encoding is set by the Pages Function
  # so the browser decompresses to the package size FreeCAD.js expects.
  npx wrangler r2 object put "$BUCKET/$f" --file="$f" --content-type="$ct" --remote
done
echo "r2 upload done"
