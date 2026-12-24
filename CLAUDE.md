# CLAUDE.md — `siliconwat.dev`

**Deploys to `siliconwat.dev`** (Cloudflare Pages, on every push to `main`), the Dharma jewel's site. ⭐ **A STATIC SITE since 2026-12-01** (roadmap A775(a), founder: *"make it live"*): three pages and no app, no login, no service worker. The landing is a 3D Silicon Wat drawn after Angkor Wat, in glass: a design, none of it built. The spec is in this repo's **codebase memory** (`spec-landing.md`), ⛔ never in this public repo; doctrine is in MA memory `project_silicon_wat` §two-landings-2026-12-01.

| file | what it is |
|---|---|
| `src/index.html` | the landing: four scroll steps (the plan in lines of light · glass from the west causeway · inside the central tower, a column of pages · first light), the four cards of the work under way, the Three Jewels, the footer. Each step carries its drawn still, shown instead of the 3D under reduced motion, Save-Data or no WebGL2 |
| `src/scene.js` | the 3D scene, built in code from Angkor Wat's plan proportions (three.js **0.187.0, pinned exactly**). It reads its colors from `site.css` (`--scene-*`), never its own. `?debug` · `?stills` · `?beat=N` · `?lang=km` |
| `src/about/index.html` | the 2026-11-23 essay, brought current 2026-12-02, English and Khmer (two `<article>`s swapped by the toggle; the Khmer our draft, marked) |
| `src/404.html` | what an old address (`/login`, `/settings`, `/3/…`) now gets |
| `src/site.css` | the one stylesheet: Tailwind v4 with its sources NAMED, the vendored brand layer (`src/brand/tokens.css`), and this surface's own values in ONE block |
| `src/site.js` | language (`?lang=` → stored → `navigator.language` → timezone), theme (footer: system · light · dark), share |
| `static/sw.js` | ⛔ the KILL-SWITCH for the old app's service worker: it drops every cache, unregisters and reloads. Never replace it with a real worker |
| `legal/privacy.md` | the privacy policy (MA A775(d); founder 2026-12-02: *"yes to the privacy pages"*), English only (legal text). The build renders it to `/privacy/` with the vendored `scripts/legal-pages.mjs` + `md-to-html.mjs` in legal.333.eco's ruled frame (draft band, AI line, the line to every version), and legal.333.eco publishes and timestamps each version at `legal.333.eco/siliconwat.dev/privacy/`. A change: edit the markdown with a new date line, deploy, then release there (`/build` Default 24). ⛔ Never edit `scripts/legal-pages.mjs`, `scripts/md-to-html.mjs`, `scripts/check-clauses.mjs` or `legal/clauses.json` here: re-vendor from legal.333.eco |

## Commands

- `npm run dev` — Vite (port 60160)
- `npm run build` — `prebuild` runs `scripts/check-brand.mjs` (the vendored brand layer still matches `brand.lock`) and `scripts/check-clauses.mjs` (the vendored clauses match their lock), then `vite build`, `scripts/legal-pages.mjs` (`/privacy/`, which also checks every piece of the text is on its page and that a planted change is seen), `scripts/pages-flat.mjs`, then `scripts/check-dist.mjs`, which fails the build on: a page registering a service worker · a `sw.js` that is not the kill-switch · a page missing its charset, viewport, `[hidden]` rule, canonical or absolute `og:image` · the landing without exactly four steps or its scene · the words this page must never say · the Khmer word for a bank · a footer without its `/privacy/` link · the privacy page without its head, the draft band and AI line as `legal/clauses.json` words them, its line to every version, or with another link or a barred word (⚠️ the ruled AI line, *Drafted with Miss Aquarius℠, an AI*, is lifted out before the words are read, on that page only). Each check was seen to FAIL on a planted copy (2026-12-01; the privacy rules 2026-12-02, 10 plants).
- `npm run preview`. A push to `main` deploys (Hosting, below).

## Hosting

**Cloudflare Pages**, project `siliconwat-dev` (founder 2026-12-01: *"Cloudflare Pages instead"*, after GitHub Pages' certificate stalled on the first cutover). **A push to `main` deploys** (`.github/workflows/cloudflare-pages.yml`, founder 2026-12-01: *"please setup Automatic deploys"*): build, `wrangler pages deploy`, then a check that `siliconwat.dev` serves this build's hashed entry asset; a docs-only commit carries `[skip ci]`. Secrets `CLOUDFLARE_API_TOKEN` (Account · Cloudflare Pages · Edit, the founder's) and `CLOUDFLARE_ACCOUNT_ID`. By hand from a checkout: `npm run build && npx wrangler pages deploy` (`wrangler.toml`). The apex is a proxied `CNAME` → `siliconwat-dev.pages.dev` on the Cloudflare zone, the custom domain attached to the project; the zone holds **no Worker routes** (read 2026-12-01; ⛔ read them again before any record changes). `static/_headers` caches the hashed `/assets/` for a year; `scripts/pages-flat.mjs` writes `about.html` so `/about` answers 200, not a redirect; `check-dist` refuses a build without either.
⛔ **Firebase is RETIRED here** (founder 2026-12-01: *"deprecate the old app on Firebase"*): no Firebase file, workflow or function in this repo; project `siliconwat-98373` has its hosting disabled and keeps only what the old app left (18 Auth accounts, the `events` collection); closing the project is the founder's. ⛔ GitHub Pages is off for this repo; `www.siliconwat.dev` is the separate stub repo that redirects to the apex.

## Words

- English and Khmer on every page, the Khmer **our draft and marked** until a native reader approves it (`/khmer-review`). ⛔ The disclosure lines (*operated by…*, *visits are counted…*) stay English in both languages until then.
- The footer's founder line on a Silicon Wat site: *Thon Ly is the Founder · Miss Aquarius℠ Titleholder is the Reciter* (founder 2026-12-01). The link covers only *Miss Aquarius*, never the ℠ or *Titleholder* (2026-12-24). ⛔ Never *Miss Aquarius℠ is the CEO* here (#65).
- The must-fire guards on what the page may say are in this repo's codebase memory (`landing-3d-silicon-wat.md`).

## Analytics

`static/analytics.js` (served at `/analytics.js`, loaded from every page) runs two beacons, both no-op'd on localhost: **Cloudflare Web Analytics** (this zone's own token) **+** a HeartBank first-party beacon POSTing `page_view`/`link_click` to `https://thonly.org/api/track`. The footer says visits are counted without cookies.
