# CLAUDE.md — `siliconwat.dev`

**Deploys to `siliconwat.dev`**, the Dharma jewel's site. ⭐ **A STATIC SITE since 2026-12-01** (roadmap A775(a), founder: *"make it live"*): three pages and no app, no login, no service worker. The landing is a 3D Silicon Wat drawn after Angkor Wat, in glass: a design, none of it built. The spec is in this repo's **codebase memory** (`spec-landing.md`), ⛔ never in this public repo; doctrine is in MA memory `project_silicon_wat` §two-landings-2026-12-01.

| file | what it is |
|---|---|
| `src/index.html` | the landing: four scroll steps (the plan in lines of light · glass from the west causeway · inside the central tower, a column of pages · first light), the four cards of the work under way, the Three Jewels, the footer. Each step carries its drawn still, shown instead of the 3D under reduced motion, Save-Data or no WebGL2 |
| `src/scene.js` | the 3D scene, built in code from Angkor Wat's plan proportions (three.js **0.187.0, pinned exactly**). It reads its colors from `site.css` (`--scene-*`), never its own. `?debug` · `?stills` · `?beat=N` · `?lang=km` |
| `src/about/index.html` | the 2026-11-23 essay (brought to canon that evening), moved into the new frame unchanged; English only for now, and the Khmer view says so |
| `src/404.html` | what an old address (`/login`, `/settings`, `/3/…`) now gets |
| `src/site.css` | the one stylesheet: Tailwind v4 with its sources NAMED, the vendored brand layer (`src/brand/tokens.css`), and this surface's own values in ONE block |
| `src/site.js` | language (`?lang=` → stored → `navigator.language` → timezone), theme (footer: system · light · dark), share |
| `static/sw.js` | ⛔ the KILL-SWITCH for the old app's service worker: it drops every cache, unregisters and reloads. Never replace it with a real worker |

## Commands

- `npm run dev` — Vite (port 60160)
- `npm run build` — `prebuild` runs `scripts/check-brand.mjs` (the vendored brand layer still matches `brand.lock`), then `vite build`, `scripts/pages-flat.mjs`, then `scripts/check-dist.mjs`, which fails the build on: a page registering a service worker · a `sw.js` that is not the kill-switch · a page missing its charset, viewport, `[hidden]` rule, canonical or absolute `og:image` · the landing without exactly four steps or its scene · the words this page must never say · the Khmer word for a bank. Each check was seen to FAIL on a planted copy (2026-12-01).
- `npm run preview`. A push to `main` deploys GitHub Pages; while DNS is on Firebase (above), the live site needs the manual Firebase deploy.

## Hosting

⚠️ **IN TRANSITION (2026-12-01, founder: *"Move to GitHub Page"*).** `.github/workflows/pages.yml` builds and deploys every push to GitHub Pages (Pages from Actions; `static/CNAME` = `siliconwat.dev` rides into the artifact, `check-dist` refuses a build without it; `scripts/pages-flat.mjs` writes `about.html` so `/about` answers 200). The repo's Pages custom domain is `siliconwat.dev` (the org's `www.siliconwat.dev` stub had reserved the apex; its claim was released the same day, and GitHub still redirects `www` to the apex).
⛔ **But the apex DNS is on FIREBASE** (one `A` → `199.36.158.100`): the first cutover (13:30–13:49 PST) put the four GitHub `A` records in, GitHub's certificate stayed at *dns_changed* (an https failure for every visitor who resolved to GitHub), and DNS was put back. Until the second attempt, **Firebase Hosting serves the site and is deployed BY HAND** (`firebase deploy --only hosting --project siliconwat-98373`, then `/deploy record`): the Firebase workflows are gone, so a push alone updates Pages, not the live site.
⏳ Then: the second cutover, `firebase hosting:disable`, and the Firebase files out of this repo (founder 2026-12-01: *"deprecate the old app on Firebase"*). The domain is verified at the SiliconWat org (`_github-pages-challenge-siliconwat`).

## Words

- English and Khmer on every page, the Khmer **our draft and marked** until a native reader approves it (`/khmer-review`). ⛔ The disclosure lines (*operated by…*, *visits are counted…*) stay English in both languages until then.
- The footer's founder line on a Silicon Wat site: *Thon Ly is the Founder · Miss Aquarius℠ Titleholder is the Reciter* (founder 2026-12-01). ⛔ Never *Miss Aquarius℠ is the CEO* here (#65).
- The must-fire guards on what the page may say are in this repo's codebase memory (`landing-3d-silicon-wat.md`).

## Analytics

`static/analytics.js` (served at `/analytics.js`, loaded from every page) runs two beacons, both no-op'd on localhost: **Cloudflare Web Analytics** (this zone's own token) **+** a HeartBank first-party beacon POSTing `page_view`/`link_click` to `https://thonly.org/api/track`. The footer says visits are counted without cookies.
