#!/usr/bin/env node
// A static host answers /about with a redirect to /about/ unless about.html exists (GitHub Pages and Cloudflare Pages alike); the canonical is /about. So every
// <dir>/index.html in dist/ (but the root's) is also written as <dir>.html: /about and /about/ both answer 200, same bytes.
import { readdirSync, statSync, copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";
const dist = new URL("../dist", import.meta.url).pathname;
let n = 0;
for (const d of readdirSync(dist)) {
  const p = join(dist, d);
  if (d !== "assets" && statSync(p).isDirectory() && existsSync(join(p, "index.html"))) { copyFileSync(join(p, "index.html"), p + ".html"); n++; }
}
console.log(`pages-flat: ${n} page(s) also written as <dir>.html`);
