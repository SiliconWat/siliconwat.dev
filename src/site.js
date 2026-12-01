// siliconwat.dev — the page's three controls, on every page: language, theme, share.
// Language order (/build Default 3): ?lang= for a test run (never stored) → the stored choice → navigator.language (km) →
// the timezone as the last tiebreak only. Theme (Default 6): stored → system. Storage reads and writes in try/catch.
const root = document.documentElement;
const pressed = (sel, key, v) => document.querySelectorAll(sel).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset[key] === v)));
const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode: the choice lasts this page only */ } };

function setLang(l) {
  root.classList.toggle("km", l === "km");
  root.classList.toggle("en", l !== "km");
  root.lang = l === "km" ? "km" : "en";
  pressed("[data-lang]", "lang", l);
}
let lang = (location.search.match(/[?&]lang=(en|km)\b/) || [])[1] || get("sw-lang");
if (!lang && /^km\b/i.test(navigator.language || "")) lang = "km";
if (!lang) { try { lang = Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Phnom_Penh" ? "km" : "en"; } catch (e) { lang = "en"; } }
setLang(lang);
document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
  setLang(b.dataset.lang); put("sw-lang", b.dataset.lang);
  dispatchEvent(new Event("resize")); // the text changed height: the scene re-measures its four stops
}));

function setTheme(m) {
  root.classList.remove("t-system", "t-light", "t-dark");
  root.classList.add("t-" + m);
  pressed("[data-theme]", "theme", m);
}
setTheme(get("sw-theme") || "system");
document.querySelectorAll("[data-theme]").forEach((b) => b.addEventListener("click", () => { setTheme(b.dataset.theme); put("sw-theme", b.dataset.theme); }));

const share = document.getElementById("share");
if (share) share.addEventListener("click", async () => {
  const url = location.href.split("?")[0].split("#")[0];
  try { if (navigator.share) { await navigator.share({ title: document.title, url }); return; } }
  catch (e) { if (e && e.name === "AbortError") return; }
  try {
    await navigator.clipboard.writeText(url);
    const t = document.getElementById("toast"); t.hidden = false; setTimeout(() => { t.hidden = true; }, 2200);
  } catch (e) { window.prompt("", url); }
});

// ?beat=N: open at step N (screenshots and test runs)
const bm = location.search.match(/[?&]beat=(\d)/);
if (bm) addEventListener("load", () => { const el = document.querySelector('[data-beat="' + bm[1] + '"]'); if (el) el.scrollIntoView(); });
