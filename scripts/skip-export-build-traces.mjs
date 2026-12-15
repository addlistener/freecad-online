#!/usr/bin/env node
/**
 * Skip Next.js @vercel/nft "Collecting build traces" for `output: 'export'`.
 *
 * Static export has no Node server runtime, so the .nft.json traces are never
 * consumed — but Next 15+ still runs the step (the old `outputFileTracing: false`
 * flag was removed). That phase races under parallel workers and can fail with
 * ENOENT on `_app.js.nft.json`. Gate it off for export builds.
 *
 * Pattern from: https://github.com/KelvinTegelaar/CIPP/blob/main/scripts/skip-export-build-traces.mjs
 * Remove once Next skips traces for `output: 'export'` upstream.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(
  path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "../web/package.json",
  ),
);

let target;
try {
  target = require.resolve("next/dist/build/index.js");
} catch {
  console.warn(
    "[skip-export-traces] next not resolvable from web/ — skipping",
  );
  process.exit(0);
}

const NEEDLE = "!isGenerateMode && !buildTracesPromise) {";
const PATCHED =
  "!isGenerateMode && !buildTracesPromise && config.output !== 'export') {";

const src = readFileSync(target, "utf8");
if (src.includes(PATCHED)) {
  console.log(
    "[skip-export-traces] already patched — NFT skipped for output: export",
  );
} else if (src.includes(NEEDLE)) {
  writeFileSync(target, src.replace(NEEDLE, PATCHED));
  console.log(
    "[skip-export-traces] patched — NFT skipped for output: export",
  );
} else {
  console.warn(
    "[skip-export-traces] patch site not found — Next internals changed; build continues unpatched",
  );
}
