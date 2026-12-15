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

// Next export leftovers + static icons from web/public — copy if present,
// never delete extras already in site/ (app.html, wasm, manifest, etc.).
const extras = [
  "404.html",
  "404",
  "favicon.ico",
  "favicon.svg",
  "apple-touch-icon.png",
  "icon-192.png",
  "icon-512.png",
  "logo-mark.svg",
  "hero-screenshot.png",
];
const copied = [];
for (const name of extras) {
  const from = path.join(outDir, name);
  if (!fs.existsSync(from)) continue;
  fs.cpSync(from, path.join(siteDir, name), { recursive: true });
  copied.push(name);
}

console.log(
  `Merged web/out → site/ (index.html + _next${copied.length ? ` + ${copied.join(", ")}` : ""})`,
);
