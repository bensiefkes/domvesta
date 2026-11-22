# Technical + On-Page SEO findings: https://domvesta.de/ (2026-10-30)

Scores: Technical 62/100, On-Page 66/100.

## Verified facts
- Pages: / (200, 48.7 KB, ~940 words SSR), /impressum/ and /datenschutz/ (200, both `noindex, follow`, no canonical, no description). Correction to brief: only 1 page is indexable.
- Redirects: http->https 301, www->apex 301, /impressum -> /impressum/ 301, single hop each. /index.html returns 200 (duplicate, no canonical needed on it; canonical on / covers it).
- Unknown URLs: 404 with GitHub default page. robots.txt, sitemap.xml, sitemap_index.xml, sitemap-index.xml, wp-sitemap.xml: all 404 (sitemap_discovery.py: found=[]).
- Headers: HTTPS/HTTP2, cache-control max-age=600, no HSTS, no CSP, no X-Content-Type-Options, no Referrer-Policy, no Permissions-Policy, `access-control-allow-origin: *` (GitHub default).
- Rendering: pure SSR/static, all content in raw HTML. Only JS: nav burger + reveal-on-scroll + scrub. Viewport meta present. lang="de" on all pages.
- Head: title 61 chars, description 122 chars, canonical https://domvesta.de/. No OG/Twitter/JSON-LD/hreflang.

## Findings

### High
1. No robots.txt and no sitemap (Crawlability). robots.txt 404 is tolerated by Google, but no sitemap means discovery relies on links only; also no AI-crawler policy.
   Fix: add `public/robots.txt`:
   ```
   User-agent: *
   Allow: /
   Sitemap: https://domvesta.de/sitemap.xml
   ```
   Add `@astrojs/sitemap` to /Users/ndiekmann/code/freelancing/joshua/astro.config.mjs (`integrations: [sitemap({ filter: p => !/impressum|datenschutz/.test(p) })]`) or hand-write `public/sitemap.xml` with only `https://domvesta.de/`. Do not list noindex pages. Submit in Google Search Console and Bing Webmaster Tools.
2. No custom 404 page. Unknown URLs return GitHub's generic "Page not found" page with no branding/nav/noindex. Fix: create `src/pages/404.astro` (reuse LegalPage-style layout or Nav, `noindex`, link back to /). GitHub Pages serves 404.html automatically.
3. Homepage internal links hit a 301 on every legal link. `src/components/Nav.astro:31` (`legalHref = p => \`/${p}\``) and `src/pages/index.astro:662-663` link to /impressum and /datenschutz without trailing slash, so each click costs a redirect and the canonical URL is not the linked URL. Fix: `/${p}/` in Nav.astro:31 and trailing slashes at index.astro:662-663. Alternatively `trailingSlash: 'always'` + `build.format: 'directory'` in astro.config.mjs (explicit).

### Medium
4. Missing social/Open Graph metadata. No og:title/description/image/url/type/locale, no twitter:card. Shared links (WhatsApp is a primary channel for this business, Instagram, LinkedIn) show bare URLs. Fix in head at `src/pages/index.astro:219-224`: add og:type=website, og:locale=de_DE, og:site_name, og:title, og:description, og:url, og:image (1200x630 in /public, absolute URL, alt), twitter:card=summary_large_image.
5. Legal pages: noindex is intentional and fine, but they lack canonical and description, and the noindex is set for all LegalPage consumers. Note Impressum/Datenschutz noindex is a valid choice; Google does not need them indexed. If you instead want them indexed (common for trust), remove line `src/layouts/LegalPage.astro:~42` and add canonical + description props. Recommend: keep noindex, add self-canonical (`<link rel="canonical" href={new URL(Astro.url.pathname, Astro.site)} />`) for hygiene and ensure Astro.url ends in a slash.
6. Reveal-on-scroll hides content without JS. `src/pages/index.astro:2255-2259`: `.reveal{opacity:0}` until IntersectionObserver adds `.in` (script ~line 820). Content is in HTML so Googlebot (renders JS) is fine, but non-rendering crawlers/AI fetchers that screenshot, no-JS users and JS failures see blank sections. Fix: scope to `html.js .reveal` and set `document.documentElement.classList.add('js')` inline in head, or use `@media (scripting: enabled)`.
7. No security headers (GitHub Pages cannot set response headers; no HSTS control). Options: (a) put Cloudflare (free) in front of the apex to set HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options/frame-ancestors, and a real CSP; or (b) accept the gap. Within GitHub Pages: a `<meta http-equiv="Content-Security-Policy">` is possible but frame-ancestors/report-only are ignored in meta and the page has inline module script + `style is:global`, so it would need `'unsafe-inline'` or hashes; low value. Sensible meta only: `<meta name="referrer" content="strict-origin-when-cross-origin">`. Ensure GitHub Settings > Pages > "Enforce HTTPS" is ticked (redirect works already).
8. Title/description tuning (On-Page). Title is 61 chars (may truncate near 60 px limit on some SERPs) and has no location/entity signal. Description has a grammar/case error: "Fristgerechte Abrechnung" mid-sentence capital and an awkward list. Fix `src/pages/index.astro:220-224`, e.g. title `Domvesta | Energie- & Versicherungsmakler für Hausverwaltungen` and description `Strom, Gas und Versicherungen für Hausverwaltungen aus einer Hand: Verträge bündeln, Unterlagen digital finden, fristgerecht abrechnen. Jetzt Gespräch vereinbaren.` (aim 140-155 chars). Include "Oldenburg"/"Norddeutschland" only if the service area is real.
9. Homepage H1 has no keyword. `index.astro` hero: "Strom. Gas. Versicherung. Ein Ansprechpartner. Weniger Aufwand." never says Hausverwaltung or Makler; the term appears only in title/description and later copy. Add a visually present subline/eyebrow in the hero with "für Hausverwaltungen" (or fold it into the H1) to align H1 with title.

### Low
10. Heading structure: H2s are slogan-like ("Persönlich da.", "Einfach starten.", "Echte Stimmen.", "Ihre Fragen.") and carry little topical meaning for search/AI extraction; legal pages skip H2 text (h2 contains only number+label, fine) and Datenschutz jumps h2 -> h4 in section 08 (`abschnitt-08` has h4 without h3 before). Consider descriptive H2s (e.g. "Strom und Gas für Hausverwaltungen", "Versicherungen für Hausverwaltungen"), keep slogans as eyebrows.
11. Internal linking is minimal: 3 pages, homepage anchors only (#leistungen, #faq...). Nav anchors fine. No heading/FAQ-level deep pages; for more organic reach consider dedicated pages (/strom-gas/, /versicherungen/) later. Footer legal links should carry trailing slash (see #3). Legal pages link back to "/" correctly.
12. External links: Calendly, WhatsApp, ProvenExpert, Instagram open third-party hosts; add `rel="noopener"` if `target=_blank` is used (not verified). Fine for SEO.
13. Cache: GitHub Pages max-age=600 for HTML and also for /_astro hashed assets (cannot be changed on GH Pages; Cloudflare could set immutable on /_astro/*). Performance specialist owns detail.
14. Images: 3 below-fold imgs with width/height, srcset, lazy, alt text present (good, CLS-safe). Hero orb is not an img (CSS/canvas, not verified in detail).

### Info
15. IndexNow: relevant mainly for Bing/Yandex/Naver; tiny static site with 1 indexable page, low value. Optional: place key file in /public and ping on deploy via GitHub Action. Skip unless Bing Webmaster Tools onboarding is done.
16. Hreflang: not needed (single German-language site, no variants). Do not add x-default alone.
17. Mobile: viewport meta correct, responsive layout with dedicated phone mode (media queries). No obvious touch-target issue from source; not verified with device emulation.
18. Core Web Vitals risks from source: fonts self-hosted via @fontsource (good, no Google Fonts requests; check `font-display: swap` - fontsource default is swap); large 2761-line inline-style page and scroll-scrubbed pinned stage may raise INP/long tasks on low-end phones; reveal transitions (opacity/transform) do not cause CLS. Defer to performance specialist for measurement.
19. Duplicate URL /index.html returns 200: harmless with canonical present.
20. www and apex both resolve with 301 to apex: correct. CNAME file contains domvesta.de.

## What works
Clean single-hop HTTPS/www/http redirects; canonical on homepage; lang=de; viewport; SSR static HTML with full content; compact, descriptive alt text and dimensions on images; local fonts; favicon set + apple-touch-icon; noindex on legal pages with follow; one H1 per page.

## Priority order
1) robots.txt + sitemap, 2) trailing-slash internal links, 3) 404.astro, 4) OG/Twitter tags, 5) title/description/H1 keyword alignment, 6) no-JS reveal fallback, 7) canonical on legal pages, 8) optional Cloudflare for headers.
