#!/usr/bin/env node
// Checks the BUILT site (dist/) after every build; a finding fails the build. Each line is a property the site must keep:
//  1. no page registers a service worker, and /sw.js is the kill-switch for the old app's (phase 4, the A213 pattern)
//  2. every page owns its head: charset, viewport, the [hidden] rule, a canonical, an ABSOLUTE og:image (Default 8)
//  3. the landing has its four beats and loads the scene
//  4. the words the landing must never say, and in Khmer never the word for a bank
//  5. Cloudflare Pages: /about and /privacy have their about.html and privacy.html, and _headers caches the hashed /assets/ for a year
//  6. the privacy policy (/privacy/, MA A775(d); founder 2026-12-02: "yes to the privacy pages"): rendered from legal/privacy.md by
//     the vendored scripts/legal-pages.mjs in legal.333.eco's ruled frame, so it has no og:image of its own and its own rules: its
//     head (charset, viewport, canonical /privacy/, /analytics.js, no noindex), the draft band and the AI line exactly as
//     legal/clauses.json words them, its one line to every version at legal.333.eco, links only to / and that line, and the
//     words the landing must never say. ⚠️ ONE exemption: the ruled AI line ("Drafted with Miss Aquarius℠, an AI", the estate's
//     named AI co-author disclosure, never an office) is lifted out before the words are read, on this page only and only that
//     exact sentence, read from legal/clauses.json by id, never typed here. Every page's footer links /privacy/.
// Run against a deliberately broken copy once (the README says how) before trusting a green run.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const dist = process.argv[2] || new URL("../dist", import.meta.url).pathname;
const bad = [];
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(dist);
const read = (p) => readFileSync(p, "utf8");
const pages = ["index.html", "about/index.html", "404.html"].map((p) => join(dist, p));
// the words the landing (and the privacy page) must never say
const BARRED = [/research program/i, /\bsign[\s-]?in\b/i, /\b(deposit|savings|interest|yield)\b/i, /\bbank\b/i, /\bproved?n?\b/i,
                /whole abhidhamma/i, /\bserver\b/i, /miss aquarius(?![\s℠]*titleholder)/i, /is the CEO/i];
// 6. the legal pages: page → its canonical path (legal-pages.mjs draws it with the slash)
const ORIGIN = "https://siliconwat.dev", HOST = "siliconwat.dev";
const LEGAL = { "privacy/index.html": "/privacy/" };
const clauses = JSON.parse(read(new URL("../legal/clauses.json", import.meta.url).pathname));
const clause = (id) => { const w = clauses.wordings?.[`${id}@${HOST}`] ?? clauses.wordings?.[id]; if (!w?.text) throw new Error(`legal/clauses.json has no ${id}`); return w.text; };
const AI_LINE = clause("ai-disclosure/en"), BAND = clause("draft-banner/en");
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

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
  const footer = (s.match(/<footer class="panel">[\s\S]*?<\/footer>/) || [""])[0];
  if (!/<a href="\/privacy\/">/.test(footer)) bad.push(`${p}: the footer does not link /privacy/`);
}

// 6. the legal pages, by their own rules
for (const [rel, path] of Object.entries(LEGAL)) {
  const p = join(dist, rel);
  if (!existsSync(p)) { bad.push(`${p}: missing`); continue; }
  const s = read(p);
  for (const [what, re] of [["charset", /<meta charset="utf-8">/i], ["viewport", /name="viewport"/],
                            ["its canonical", new RegExp(`<link rel="canonical" href="${ORIGIN}${path}">`)],
                            ["the visit counter (/analytics.js), as on every page", /<script src="\/analytics\.js" defer><\/script>/]]) {
    if (!re.test(s)) bad.push(`${p}: no ${what}`);
  }
  for (const [what, line] of [["the draft band", `<p class="draft-band" role="note">${esc(BAND)}</p>`], ["the AI line", `<p class="ai-line">${esc(AI_LINE)}</p>`],
                              ["its line to every version", `<a href="https://legal.333.eco/${HOST}${path}">Every version of this document, timestamped</a>`]]) {
    if (!s.includes(line)) bad.push(`${p}: no ${what}, as legal/clauses.json words it`);
  }
  if (/noindex|nofollow/i.test(s) || /<meta name="(googlebot|bingbot|slurp|yandex|robots)"/i.test(s)) bad.push(`${p}: turns a crawler away (noindex/robots meta)`);
  if (/ធនាគារ/.test(s)) bad.push(`${p}: the Khmer word for a bank`);
  const raw = s.replace(/<(svg|script|style)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ");
  const text = raw.split(AI_LINE).join(" ");
  if (raw === text) bad.push(`${p}: the AI line was not found to lift out (the exemption would be reading nothing)`);
  for (const re of BARRED) { const m = text.match(re); if (m) bad.push(`${p}: says "${m[0]}"`); }
  const allowed = new Set(["/", `https://legal.333.eco/${HOST}${path}`]);
  for (const m of s.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) if (!allowed.has(m[1])) bad.push(`${p}: a link outside its allowlist: ${m[1]}`);
}

// Cloudflare Pages: /about answers 200 without a redirect only with about.html; the hashed /assets/ are cached a year by _headers
if (!existsSync(join(dist, "about.html"))) bad.push("dist/about.html: missing (/about would redirect to /about/)");
if (!existsSync(join(dist, "privacy.html"))) bad.push("dist/privacy.html: missing (/privacy would redirect to /privacy/)");
if (!existsSync(join(dist, "_headers")) || !/\/assets\/\*\s+Cache-Control: public, max-age=31536000, immutable/.test(read(join(dist, "_headers")))) bad.push("dist/_headers: missing, or without the year-long cache on /assets/*");
const landing = existsSync(pages[0]) ? read(pages[0]) : "";
if ((landing.match(/data-beat="\d"/g) || []).length !== 4) bad.push("index.html: not exactly four beats");
if (!/<script type="module"[^>]*src="\/assets\/[^"]+\.js"/.test(landing)) bad.push("index.html: the scene module is not loaded");
const text = landing.replace(/<(svg|script|style|head)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ");
for (const re of BARRED) {
  const m = text.match(re);
  if (m) bad.push(`index.html: says "${m[0]}"`);
}

if (bad.length) { console.error("check-dist: " + bad.length + " finding(s)\n  " + bad.join("\n  ")); process.exit(1); }
console.log(`check-dist: ${pages.length} pages + ${Object.keys(LEGAL).length} legal page, ${files.length} files — no service worker, heads whole, four beats, the footer links /privacy/, the privacy page in its ruled frame, no barred words`);
