// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://domvesta.de',
  // CSS goes into the HTML instead of separate files that block the first
  // paint. GitHub Pages caches every file for only 10 minutes, so separate
  // stylesheets hardly gained anything from the browser cache anyway.
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    build: {
      // Astro builds for "esnext", so the CSS minifier adds no vendor prefixes
      // (e.g. -webkit-backdrop-filter for the frosted nav in Safari < 18).
      // Vite's own default baseline, with Chrome lowered to 80: the built-in
      // browsers of TVs and meeting-room displays run Chromium versions years
      // behind. With chrome80 the minifier writes media queries as max-width
      // instead of the range syntax (width<=720px, Chrome 104+), expands inset
      // (Chrome 87+) and keeps fallback lines for newer units. svh is handled
      // in postcss.config.mjs.
      cssTarget: ['chrome80', 'edge80', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
