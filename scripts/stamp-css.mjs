#!/usr/bin/env node
/**
 * Cache-bust asset links.
 *
 * Rewrites every `assets/<file>.css?v=…` and `assets/<file>.js?v=…`
 * reference across the site to a short content hash of that asset, so a
 * deploy never serves a stale stylesheet from a browser or CDN cache.
 * Idempotent: unchanged assets keep their existing stamp.
 *
 * Run: npm run build:css
 */
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const assetsDir = path.join(root, "assets");

const stamps = new Map();
for (const file of fs.readdirSync(assetsDir)) {
  if (!/\.(css|js)$/.test(file)) continue;
  const hash = crypto
    .createHash("sha256")
    .update(fs.readFileSync(path.join(assetsDir, file)))
    .digest("hex")
    .slice(0, 8);
  stamps.set(file, hash);
}

function htmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...htmlFiles(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

/* Matches ./assets/base.css, ../assets/site.js, assets/home.css?v=old — the
   optional existing ?v= stamp is consumed so re-runs replace rather than
   append. */
const assetRef = /((?:\.{1,2}\/)?assets\/([\w.-]+\.(?:css|js)))(\?v=[\w]+)?/g;

let changed = 0;
for (const file of htmlFiles(root)) {
  const before = fs.readFileSync(file, "utf8");
  const after = before.replace(assetRef, (match, refPath, name) => {
    const stamp = stamps.get(name);
    return stamp ? `${refPath}?v=${stamp}` : match;
  });
  if (after !== before) {
    fs.writeFileSync(file, after);
    changed += 1;
  }
}

console.log(
  `build:css — stamped ${stamps.size} assets across ${changed} updated file(s)`,
);
