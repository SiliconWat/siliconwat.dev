#!/usr/bin/env node
// Checks the BUILT site (dist/) after every build; a finding fails the build. Each line is a property the site must keep:
//  1. no page registers a service worker, and /sw.js is the kill-switch for the old app's (phase 4, the A213 pattern)
//  2. every page owns its head: charset, viewport, the [hidden] rule, a canonical, an ABSOLUTE og:image (Default 8)
//  3. the landing has its four beats and loads the scene
//  4. the words the landing must never say, and in Khmer never the word for a bank
//  5. GitHub Pages: dist/CNAME is siliconwat.dev, and /about has its about.html
// Run against a deliberately broken copy once (the README says how) before trusting a green run.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = process.argv[2] || new URL("../dist", import.meta.url).pathname;
const bad = [];
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(dist);
const read = (p) => readFileSync(p, "utf8");
const pages = ["index.html", "about/index.html", "404.html"].map((p) => join(dist, p));

for (const p of files.filter((f) => /\.(html|js)$/.test(f) && !f.endsWith("/sw.js"))) {
  if (/serviceWorker\s*\.\s*register/.test(read(p))) bad.push(`${p}: registers a service worker`);
}
const sw = join(dist, "sw.js");
if (!existsSync(sw) || !/unregister\(\)/.test(read(sw))) bad.push("dist/sw.js: missing, or not the kill-switch");

for (const p of pages) {
  if (!existsSync(p)) { bad.push(`${p}: missing`); continue; }
  const s = read(p);
  for (const [what, re] of [["charset", /<meta charset="utf-8">/i], ["viewport", /name="viewport"/], ["[hidden] rule", /\[hidden\]\{display:none!important\}/],
                            ["canonical", /rel="canonical" href="https:\/\/siliconwat\.dev\//], ["absolute og:image", /property="og:image" content="https:\/\//]]) {
    if (!re.test(s)) bad.push(`${p}: no ${what}`);
  }
  if (/ធនាគារ/.test(s)) bad.push(`${p}: the Khmer word for a bank`);
}

// GitHub Pages: the custom domain survives only if CNAME is inside the uploaded artifact; /about answers without a redirect
if (!existsSync(join(dist, "CNAME")) || read(join(dist, "CNAME")).trim() !== "siliconwat.dev") bad.push("dist/CNAME: missing or not siliconwat.dev (the domain would unmap)");
if (!existsSync(join(dist, "about.html"))) bad.push("dist/about.html: missing (/about would 301 to /about/ on Pages)");
const landing = existsSync(pages[0]) ? read(pages[0]) : "";
if ((landing.match(/data-beat="\d"/g) || []).length !== 4) bad.push("index.html: not exactly four beats");
if (!/<script type="module"[^>]*src="\/assets\/[^"]+\.js"/.test(landing)) bad.push("index.html: the scene module is not loaded");
const text = landing.replace(/<(svg|script|style|head)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ");
for (const re of [/research program/i, /\bsign[\s-]?in\b/i, /\b(deposit|savings|interest|yield)\b/i, /\bbank\b/i, /\bproved?n?\b/i,
                  /whole abhidhamma/i, /\bserver\b/i, /miss aquarius(?![\s℠]*titleholder)/i, /is the CEO/i]) {
  const m = text.match(re);
  if (m) bad.push(`index.html: says "${m[0]}"`);
}

if (bad.length) { console.error("check-dist: " + bad.length + " finding(s)\n  " + bad.join("\n  ")); process.exit(1); }
console.log(`check-dist: ${pages.length} pages, ${files.length} files — no service worker, heads whole, four beats, no barred words`);
