#!/usr/bin/env node
// This site's words for the native readers' Khmer review (/khmer-review): every text the three pages show, English and Khmer
// held in ONE file each (t-en / t-km spans, About's two articles), paired run by run by the skill's static-site engine
// (html-site.mjs), plus the draft notice (the site has no /km page: its head is shown in English only, so it waits).
// The skill turns it into the review page on demo.siliconwat.dev.
//
//   npm run khmer-strings        → staging/khmer-strings.json   (staging/ is ignored by git; never in the site's build)
//   npm run khmer-apply -- <pulled.json> [--dry]   (⚠️ the `--`: without it npm keeps --dry for itself; it is read from npm's env too)
//        writes approved Khmer into src/about/index.html, src/404.html and the draft notice. ⛔ The landing's words
//        are written FIRST in demo.siliconwat.dev's build-landing.py, then by hand here: for those the apply names the hand edit
//        and writes nothing. The waiting group (shown only in English today) is never applied.
//   npm run khmer-capture        → the review's pictures (the local build, in Khmer; npm run build first)
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SKILL = join(ROOT, "../../../.claude/skills/khmer-review");
const { strings, apply } = await import(join(SKILL, "html-site.mjs"));
const { decode, encodeText } = await import(join(SKILL, "html-runs.mjs"));

const cls = (el, c) => (el?.attrs?.find((a) => a.name === "class")?.value ?? "").split(/\s+/).includes(c);

// the draft notice under the title on every page: one text, "English · Khmer"
const DRAFT = /(<div class="draft">|<p class="draftnote">)([^<]*?) · ([^<]*?)(<\/div>|<\/p>)/g;
const pagesHtml = (root) => { const out = []; const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith(".html")) out.push(p); } }; walk(join(root, "src")); return out; };
const draft = {
  group: ["The draft notice, at the top of every page", "សេចក្តីជូនដំណឹងអំពីសេចក្តីព្រាង នៅខាងលើគ្រប់ទំព័រ"],
  read(root) {
    const m = [...readFileSync(join(root, "src/index.html"), "utf8").matchAll(DRAFT)][0];
    if (!m) throw new Error("src/index.html: no draft notice");
    return [{ key: "draft-notice", en: decode(m[2]), km: decode(m[3]), note: "under the title, on every page", note_km: "ក្រោមចំណងជើង លើគ្រប់ទំព័រ" }];
  },
  write(root, key, newKm, dry) {
    if (key !== "draft-notice") return false;
    let n = 0;
    for (const f of pagesHtml(root)) {
      const src = readFileSync(f, "utf8");
      const out = src.replace(DRAFT, (all, a, en, km, b) => { n++; return `${a}${en} · ${encodeText(newKm)}${b}`; });
      if (out !== src && !dry) writeFileSync(f, out);
    }
    console.log(`  draft-notice: ${n} place(s)`);
    return true;
  },
};

// the privacy policy (/privacy/, MA A775(d)): legal text, shown ONLY in English until counsel and a native reader approve a Khmer
// version (legal.333.eco SPEC §5), so it waits here for the readers to translate later; never applied. Read from legal/privacy.md
// piece by piece with the vendored generator's own splitter (scripts/legal-pages.mjs), so the pieces are the ones the page shows.
const { docPieces } = await import(join(ROOT, "scripts", "legal-pages.mjs"));
const { mdToText } = await import(join(ROOT, "scripts", "md-to-html.mjs"));
const { createHash } = await import("node:crypto");
const privacy = {
  group: ["Waiting · the privacy policy (/privacy/), in English only until it has a Khmer version",
    "កំពុងរង់ចាំ · គោលការណ៍ឯកជនភាព (/privacy/) ជាភាសាអង់គ្លេសតែប៉ុណ្ណោះ រហូតដល់មានកំណែជាភាសាខ្មែរ"],
  waiting: true,
  read(root) {
    const md = readFileSync(join(root, "legal", "privacy.md"), "utf8");
    const seen = new Set();
    return docPieces(md).filter((p) => !/^#\s/.test(p.trim()))   // its title is the footer link's words, already an entry
      .map((p) => mdToText(p.trim()).replace(/\s+/g, " ").trim()).filter((t) => t && !seen.has(t) && seen.add(t))
      .map((en) => ({ key: `privacy:${createHash("sha256").update(en).digest("hex").slice(0, 8)}`, en, km: null,
        note: "the privacy policy, /privacy/ (legal text: English only for now)", note_km: "គោលការណ៍ឯកជនភាព /privacy/ (អត្ថបទច្បាប់៖ ជាភាសាអង់គ្លេសតែប៉ុណ្ណោះសម្រាប់ពេលនេះ)" }));
  },
};

export const cfg = {
  root: ROOT,
  surface: "siliconwat.dev",
  title: "siliconwat.dev",
  about: "siliconwat.dev, the Dharma site of Silicon Wat ℠: the landing, About, and the page for an address that is not here.",
  about_km: "siliconwat.dev គេហទំព័រព្រះធម៌ របស់ Silicon Wat ℠៖ ទំព័រដើម ទំព័រអំពី និងទំព័រសម្រាប់អាសយដ្ឋានដែលមិនមាន។",
  accent: "#c2410c",
  scoped: true,   // places from the page's structure: a card heading names only its card; an article's own header is not the page's
  pages: [
    { id: "home", name: "The landing", name_km: "ទំព័រដើម", en: "src/index.html", km: null,
      source: "demo.siliconwat.dev build-landing.py (COPY, CARDS, JEWELS) first, then src/index.html by hand" },
    { id: "about", name: "About (/about)", name_km: "អំពី (/about)", en: "src/about/index.html", km: null },
    { id: "404", name: "A page that is not here", name_km: "ទំព័រដែលមិនមាន", en: "src/404.html", km: null },
  ],
  extra: [draft, privacy],   // no /km page: the landing's head is shown in English only, so it is in the waiting group
  unmarked: {
    group: ["Waiting · the footer's notices, read aloud, tab titles and link previews (shown in English until translated)",
      "កំពុងរង់ចាំ · សេចក្តីជូនដំណឹងនៅបាតទំព័រ អត្ថបទអានឮៗ ចំណងជើងផ្ទាំង និងការចែករំលែកតំណ (បង្ហាញជាភាសាអង់គ្លេស រហូតដល់មានការបកប្រែ)"],
    skip: (run) => cls(run.el, "wm"),   // the wordmark, a name in both languages
  },
};

const args = process.argv.slice(2);
// --dry, or npm_config_dry_run when npm took `--dry` for itself (it expands it to its own dry-run) (2026-12-02: `npm run khmer-apply <file> --dry` WROTE the pages)
if (args[0] === "apply") apply(cfg, JSON.parse(readFileSync(args[1], "utf8")), args.includes("--dry") || process.env.npm_config_dry_run === "true");
else strings(cfg);
