# Performance audit: https://domvesta.de/ (2026-10-30)

Source: LAB only. PSI API was rate-limited (no key), no CrUX field data. Lighthouse 12.8.2 CLI run locally against the live site (simulated throttling on mobile). INP cannot be measured in lab; TBT used as proxy.

| | Mobile | Desktop |
|---|---|---|
| Performance score | 92 | 100 |
| LCP | 2.6 s (borderline; limit 2.5 s) | 0.4 s |
| FCP | 2.6 s | 0.4 s |
| TBT (INP proxy) | 110 ms | 0 ms |
| CLS | 0.002 | 0.006 |
| TTI / Speed Index | 2.8 s / 2.6 s | 0.4 s / 0.5 s |
| Transfer | 348 KiB | 348 KiB |

LCP element: h1#hero-title (text), not the orb or an image. Mobile LCP breakdown: TTFB 88 ms, render delay 160 ms (insight numbers), the rest is the simulated-throttle CSS/font wait. Estimated overall: LCP needs-improvement/borderline on slow mobile, INP likely good, CLS good. Verify with CrUX once traffic exists.

## What works
- CLS essentially zero; images have width/height; font-display: swap on all @font-face.
- LCP is text, so no image discovery problem; TTFB 20-40 ms (Fastly).
- Team image lazy + srcset + decoding=async. Total weight 348 KiB.
- three.js is bundled in a `type=module` script (deferred, non-blocking for parse), WebGL failure handled by safeMount; DOM small.
- Orb honors prefers-reduced-motion and caps pixel ratio at 2.

## Findings

### 1. Medium: render-blocking CSS delays FCP/LCP on mobile
Two blocking stylesheets (index ~39 KB raw / ~8 KB transfer, Nav ~8 KB raw / ~2.5 KB). Lighthouse estimates ~1,050 ms mobile savings (render-blocking-insight). Fonts are not preloaded, so the h1 (LCP) waits CSS, then Archivo (90 KB woff2) discovery, then swap.
Fix: set `build.inlineStylesheets: "always"` in /Users/ndiekmann/code/freelancing/joshua/astro.config.mjs (total CSS ~11 KB gz, acceptable) so no CSS request blocks render; or "auto" plus inlining critical hero CSS.

### 2. Medium: no font preload; 4 font files on the critical path
No `<link rel="preload">` anywhere in dist/index.html. Archivo latin woff2 is 90 KB (variable, wdth axis); Schibsted 400/500/600 (~25 KB each) and Instrument Serif (21 KB) also downloaded. Fonts only discovered after CSS parse.
Fix in the layout (e.g. /Users/ndiekmann/code/freelancing/joshua/src/layouts or head of src/pages/index.astro): preload the Archivo latin woff2 (and Instrument Serif if used in hero) with `as="font" type="font/woff2" crossorigin`. Subset Archivo to drop the wdth axis if unused (fontsource `wght`-only file) to cut ~50%+. Consolidate Schibsted to a variable file or fewer weights (3 files, 75 KB). Consider `size-adjust` fallback metrics to keep swap CLS ~0 (currently fine).

### 3. Medium: three.js bundle 558 KB raw / ~138 KB gzip (140 KB transfer) evaluated eagerly
/Users/ndiekmann/code/freelancing/joshua/dist/_astro/index.astro_astro_type_script_index_0_lang.18FHed8c.js is the single page script (three + BufferGeometryUtils + scroll logic). `import * as THREE` pulls in the whole library; Lighthouse flags ~56 KiB unused JS. Parsed/executed and `mountOrb` runs immediately at load (src/pages/index.astro ~line 668-698; WebGLRenderer creation in src/scripts/orb.ts ~line 367). This is the likely source of mobile TBT 110 ms and the TTI 2.8 s; it also competes for bandwidth on slow mobile and is the main INP risk (scroll handlers + rAF render loop on the main thread, and shader compile on first frame).
Fixes:
- Split orb from the scroll/nav logic: keep pinned-stage/scroll code in a tiny script; load the orb with dynamic `import("../scripts/orb")` after first paint (`requestIdleCallback` / `load` event, or IntersectionObserver on `.orb-stage`). Then LCP and nav interactivity never wait on 140 KB of three.
- Use named imports (`import { WebGLRenderer, Scene, ... } from "three"`) to let tree-shaking drop unused modules (expect 30-50% smaller); avoid `import * as THREE`.
- Pause the rAF loop when the stage is off-screen (already partially done via `running()`; verify it uses IntersectionObserver / visibilitychange).
- `antialias: true` + DPR 2 on phones is costly: cap DPR at 1.5 on mobile.

### 4. Low: cache TTL 10 min on all assets (cache-insight: ~309 KiB re-downloaded on repeat visits)
GitHub Pages cannot set headers. Fix: put Cloudflare (free) in front of the domain with an edge/browser cache rule of 1 year for `/_astro/*`, or accept. Repeat-visit only; no field CWV impact on first view.

### 5. Info: local dist/ is stale
Live CSS hashes (index.Dz4HjsnK.css, Nav.DgCoOsN0.css) differ from local dist/ (index.BoAfVMs_.css), though the JS hash matches. Re-run the build before verifying fixes. Source is also 48 KB HTML uncompressed, fine.

## Priority
1. Defer/split the three.js orb (finding 3): biggest TBT/INP and bandwidth win.
2. Inline CSS + preload hero font (1, 2): lowest-risk LCP gain on mobile (target <2.0 s lab).
3. Re-test with PSI/CrUX when an API key is configured; INP field data is unverified.
