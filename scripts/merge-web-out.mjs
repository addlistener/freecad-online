#!/usr/bin/env node
/**
 * Copy Next static export (web/out) into site/ without wiping the editor shell.
 * Overwrites index.html and refreshes _next/; leaves app.html, wasm, etc.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "web", "out");
const siteDir = path.join(root, "site");

if (!fs.existsSync(outDir)) {
  console.error("Missing web/out — run next build first");
  process.exit(1);
}

fs.mkdirSync(siteDir, { recursive: true });

const indexSrc = path.join(outDir, "index.html");
if (!fs.existsSync(indexSrc)) {
  console.error("Missing web/out/index.html");
  process.exit(1);
}
fs.copyFileSync(indexSrc, path.join(siteDir, "index.html"));

const nextSrc = path.join(outDir, "_next");
const nextDst = path.join(siteDir, "_next");
if (fs.existsSync(nextSrc)) {
  fs.rmSync(nextDst, { recursive: true, force: true });
  fs.cpSync(nextSrc, nextDst, { recursive: true });
}

// Optional Next export leftovers (404.html, etc.) — copy if present, never delete extras in site/
for (const name of ["404.html", "404", "favicon.ico"]) {
  const from = path.join(outDir, name);
  if (!fs.existsSync(from)) continue;
  const to = path.join(siteDir, name);
  fs.cpSync(from, to, { recursive: true });
}

console.log("Merged web/out → site/ (index.html + _next)");
