#!/usr/bin/env node
// The Khmer review's screenshots for this site (/khmer-review capture): the last build (dist/, `npm run build` first) served by
// `python3 -m http.server` on a FREE port of 127.0.0.1 (never localhost: another session may hold [::] on a common port), every
// screen of scripts/khmer-states.json in Khmer, written beside the review page on demo.siliconwat.com.
//   npm run khmer-capture            (then /khmer-review's `sheet` again, so the page lists the pictures, and push the demo repo)
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SKILL = join(ROOT, "../../../.claude/skills/khmer-review/capture.mjs");
const SITE = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).name;
const OUT = join(ROOT, `../demo.${SITE}/khmer/${SITE}/shots`);
if (!existsSync(join(ROOT, "dist/index.html"))) { console.error("khmer-capture: no dist/ — npm run build first"); process.exit(1); }
execFileSync("npm", ["run", "-s", "khmer-strings"], { cwd: ROOT, stdio: "inherit" });

const port = await new Promise((res, rej) => { const s = createServer(); s.on("error", rej); s.listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => res(p)); }); });
const states = JSON.parse(readFileSync(join(ROOT, "scripts/khmer-states.json"), "utf8"));
states.base = `http://127.0.0.1:${port}`;
mkdirSync(join(ROOT, "staging"), { recursive: true });
const run = join(ROOT, "staging", "khmer-states.run.json");   // staging/ is ignored; a `before` step would run in staging/.. = this repo
writeFileSync(run, JSON.stringify(states, null, 1));

const server = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1", "--directory", join(ROOT, "dist")], { stdio: "ignore" });
try {
  let up = false;
  for (let i = 0; i < 40 && !up; i++) { await new Promise((r) => setTimeout(r, 250)); up = await fetch(`${states.base}/`).then((r) => r.ok, () => false); }
  if (!up) throw new Error(`the local server on ${states.base} never answered`);
  execFileSync(process.execPath, [SKILL, "--strings", join(ROOT, "staging/khmer-strings.json"), "--states", run, "--out", OUT], { stdio: "inherit" });
} finally { server.kill(); }
