import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// siliconwat.dev: a static site, three pages, no app (A775(a), founder 2026-12-01).
// - root="src": the pages are src/index.html, src/about/index.html and src/404.html.
// - publicDir="../static": copied verbatim (robots, sitemap, IndexNow key, analytics.js, icons, og.png, the kill-switch sw.js).
// - The 3D scene (src/scene.js, three.js) is a module of the landing only.
// ⛔ No service worker, ever (scripts/check-dist.mjs): static/sw.js is the kill-switch for the old app's.
export default defineConfig({
    root: "src",
    publicDir: "../static",
    plugins: [tailwindcss()],
    build: {
        outDir: "../dist",
        emptyOutDir: true,
        target: ["es2020", "safari16"],
        chunkSizeWarningLimit: 700, // the scene module is three.js, ~148 kB gzipped, on purpose
        rollupOptions: {
            input: { main: "src/index.html", about: "src/about/index.html", notfound: "src/404.html" }
        }
    },
    server: { port: 60160, host: true },
    preview: { port: 60160, host: true }
});
