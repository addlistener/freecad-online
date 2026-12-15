#!/usr/bin/env bash
# Smoke-check freecad-online Worker responses (headers only for large R2 objects).
# Usage: bash scripts/verify-worker.sh https://host
set -euo pipefail

BASE="${1:?usage: verify-worker.sh https://host}"
BASE="${BASE%/}"
FAIL=0

# Prefer HEAD; some stacks only allow GET — fall back to ranged GET.
fetch_headers() {
  local url=$1
  local headers
  headers=$(curl -sS -I --max-time 60 "$url" 2>/dev/null || true)
  local code
  code=$(printf '%s' "$headers" | head -n1 | tr -d '\r')
  if printf '%s' "$code" | grep -qE ' 200| 301| 302| 308| 404'; then
    printf '%s' "$headers"
    return
  fi
  curl -sS -D - -o /dev/null --range 0-0 --max-time 60 "$url" || true
}

check() {
  local label=$1
  local url=$2
  shift 2
  local headers
  headers=$(fetch_headers "$url")
  local status
  status=$(printf '%s' "$headers" | head -n1 | tr -d '\r')
  echo "==> $label"
  echo "    $status"
  local ok=1
  for want in "$@"; do
    if printf '%s' "$headers" | grep -qiE "^${want}"; then
      echo "    ok  $want"
    else
      echo "    FAIL missing: $want"
      ok=0
    fi
  done
  if [[ $ok -eq 0 ]]; then FAIL=1; fi
}

check_status() {
  local label=$1 url=$2 expect=$3
  local code
  code=$(curl -sS -o /dev/null -w '%{http_code}' --max-time 60 -I "$url" 2>/dev/null || echo 000)
  # Some servers reject HEAD
  if [[ $code == "000" || $code == "405" || $code == "501" ]]; then
    code=$(curl -sS -o /dev/null -w '%{http_code}' --max-time 60 --range 0-0 "$url" || echo 000)
  fi
  echo "==> $label"
  if [[ $code == "$expect" ]]; then
    echo "    ok  HTTP $code"
  else
    echo "    FAIL HTTP $code (want $expect)"
    FAIL=1
  fi
}

check_redirect() {
  local label=$1 url=$2 expect_loc=$3
  local headers
  headers=$(fetch_headers "$url")
  echo "==> $label"
  local code
  code=$(printf '%s' "$headers" | head -n1 | tr -d '\r')
  echo "    $code"
  if printf '%s' "$headers" | grep -qiE "^[Ll]ocation:.*${expect_loc}"; then
    echo "    ok  Location → $expect_loc"
  else
    echo "    FAIL Location (want $expect_loc)"
    printf '%s\n' "$headers" | grep -i '^location:' || true
    FAIL=1
  fi
}

# Landing: no COEP (fonts/embeds stay free)
check "GET /" "$BASE/" \
  "HTTP/.* 200" \
  "content-type:.*text/html"

# Editor isolation (headers from Worker, not Assets _headers)
check "GET /app" "$BASE/app" \
  "HTTP/.* 200" \
  "content-type:.*text/html" \
  "cross-origin-opener-policy:.*same-origin" \
  "cross-origin-embedder-policy:.*require-corp" \
  "x-freecad-via:.*worker"

check_redirect "GET /app/" "$BASE/app/" "/app"

# R2 engine via Worker.
# CF may strip Content-Encoding on HEAD for encodeBody:manual responses —
# assert CE on a ranged GET instead.
check "HEAD /FreeCAD.data.gz" "$BASE/FreeCAD.data.gz" \
  "HTTP/.* 200" \
  "content-type:.*application/octet-stream" \
  "cross-origin-embedder-policy:.*require-corp" \
  "cache-control:.*no-transform" \
  "x-freecad-engine:.*worker-r2"

GZ_HEADERS=$(curl -sS -D - -o /tmp/freecad-verify.gz.part --range 0-64 --max-time 60 "$BASE/FreeCAD.data.gz" || true)
echo "==> GET /FreeCAD.data.gz (bytes 0-64)"
echo "    $(printf '%s' "$GZ_HEADERS" | head -n1 | tr -d '\r')"
GZ_OK=1
for want in "content-encoding:.*gzip" "x-freecad-engine:.*worker-r2" "content-type:.*application/octet-stream"; do
  if printf '%s' "$GZ_HEADERS" | grep -qiE "^${want}"; then
    echo "    ok  $want"
  else
    echo "    FAIL missing: $want"
    GZ_OK=0
  fi
done
MAGIC=$(xxd -p -l 2 /tmp/freecad-verify.gz.part 2>/dev/null | tr -d '\n' || true)
echo "==> gzip magic on FreeCAD.data.gz"
if [[ $MAGIC == 1f8b ]]; then
  echo "    ok  $MAGIC"
else
  echo "    FAIL magic='$MAGIC' (want 1f8b)"
  GZ_OK=0
fi
if [[ $GZ_OK -eq 0 ]]; then FAIL=1; fi

check "GET /FreeCAD.wasm" "$BASE/FreeCAD.wasm" \
  "HTTP/.* 200" \
  "content-type:.*application/wasm" \
  "cross-origin-embedder-policy:.*require-corp"

check "GET /gmsh.wasm" "$BASE/gmsh.wasm" \
  "HTTP/.* 200" \
  "content-type:.*application/wasm"

# Pthread worker entry: must carry COEP under the isolated /app document.
check "GET /FreeCAD.js" "$BASE/FreeCAD.js" \
  "HTTP/.* 200" \
  "cross-origin-embedder-policy:.*require-corp" \
  "cross-origin-opener-policy:.*same-origin" \
  "x-freecad-via:.*worker"

check_status "GET /definitely-missing-xyz" "$BASE/definitely-missing-xyz" "404"

echo
if [[ $FAIL -ne 0 ]]; then
  echo "VERIFY FAILED"
  exit 1
fi
echo "VERIFY OK"
