#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENG="$ROOT/engine"
mkdir -p "$ENG"
cd "$ENG"
BASE="https://github.com/Virtastic/freecad-web/releases/download/v1.0.9"
declare -A EXPECT=(
  [FreeCAD.wasm]=194413589
  [FreeCAD.data]=307343992
  [gmsh.wasm]=28544766
)
# small files live in Next public/ (copied into web/out on build)
SITE="$ROOT/web/public"
declare -A SMALL=(
  [FreeCAD.js]=1467418
  [gmsh.js]=93050
  [ccx.js]=86366
  [ccx.wasm]=4886227
)

fetch() {
  local dir=$1 name=$2 want=$3
  local path="$dir/$name"
  if [[ -f $path ]] && [[ $(wc -c <"$path") -eq $want ]]; then
    echo "ok $name"
    return
  fi
  echo "fetch $name"
  curl -fL --retry 30 --retry-all-errors --retry-delay 2 -C - -o "$path.part" "$BASE/$name"
  local sz
  sz=$(wc -c <"$path.part")
  [[ $sz -eq $want ]] || { echo "size mismatch $name: $sz != $want" >&2; exit 1; }
  mv -f "$path.part" "$path"
}

for f in "${!EXPECT[@]}"; do fetch "$ENG" "$f" "${EXPECT[$f]}"; done
for f in "${!SMALL[@]}"; do fetch "$SITE" "$f" "${SMALL[$f]}"; done
echo "all assets ready"
