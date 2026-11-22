# Visual / mobile audit: https://domvesta.de/ (captured 2026-10-30)

Screenshots: /Users/ndiekmann/code/freelancing/joshua/domvesta.de-audit/screenshots/
(home_{desktop,mobile}_{gl,nogl}_atf.png, home_*_scroll{25,50,75}.png, home_mobile_menu_open.png, impressum_{desktop,mobile}.png, domvesta_de_{desktop,laptop,tablet,mobile}.png)

## Findings (severity ranked)

1. MEDIUM - Mobile without WebGL: horizontal overflow, header controls pushed off-screen.
   With WebGL disabled at 390px, document scrollWidth is 481px. The phone icon is clipped and the hamburger is off-screen (home_mobile_nogl_atf.png), so the menu is unreachable without sideways scrolling. Cause: the orb fallback rings and a SPAN (right edge 489px) are wider than the viewport, and there is no overflow-x clip. With WebGL on, scrollWidth is 390. Affects no-WebGL/low-power/blocked-GPU users. Fix: overflow-x: clip on html/body or the hero.
2. MEDIUM - Mobile sticky header is transparent. Scrolled headings run under the logo and icons and are unreadable (home_mobile_scroll50.png, "PERSÖNLICH DA. LANGFRISTIG AN IHRER" overlaps the nav). Add a background or blur to the header after scroll.
3. LOW-MEDIUM - Desktop 1440: the H1 line "EIN ANSPRECHPARTNER." runs into the orb wireframe (x about 800px) (home_desktop_gl_atf.png). Legible but collides.
4. LOW - Mobile H1 is 24px (desktop 47.5px). It is readable and fully above the fold. Body is 16px.
5. LOW - Small tap targets: footer and legal links Impressum/Datenschutz are 63x15 and 69x15; footer email and phone are 18px tall; the in-hero inline mailto/legal links are 15-19px tall. Desktop top-nav links are 11px tall text (fine for pointer). Header WhatsApp is 35x35 on desktop. Mobile header icons, hamburger and CTA (52px tall) are fine.
6. LOW - 18 (desktop) / 31 (mobile) text nodes under 12px (section counter, "UNVERBINDLICH KENNENLERNEN", nav labels). Light grey on cream has low-ish contrast. Check against WCAG AA.
7. INFO - Heavy page: about 9.7k px tall on desktop and 11.7k px on mobile. Expected for a scroll-driven layout.

## Passes
- H1 ("STROM. GAS. VERSICHERUNG. EIN ANSPRECHPARTNER. WENIGER AUFWAND."), subline and primary CTA "ERSTGESPRÄCH VEREINBAREN" are all above the fold on mobile (CTA at y=393-445 of 844) and on desktop (y=627-690 of 900). CTA is 52px tall.
- No cookie banner, modal or interstitial overlay (none detected, none visible).
- No horizontal overflow with WebGL on, desktop or mobile. /impressum/ has none at 1440 or 390.
- Mobile menu opens cleanly, 10 entries, CTA, email, Instagram/WhatsApp buttons, legal links (home_mobile_menu_open.png).
- Legal page layout is clean on mobile.
- Section counter "01 / 10 · ÜBERBLICK" renders.
- Layout shifts: none visible between the load capture and the 3s-later capture (identical ATF layout). Not measured with a CLS tool.

## WebGL hero
- Headless Chromium with SwiftShader: three.js orb renders on desktop and mobile (canvas 806x900 desktop, 390x320 mobile). Only console warnings (GL ReadPixels stall).
- WebGL disabled: THREE.WebGLRenderer errors, then the console warning "[domvesta] orb disabled". The page degrades gracefully. The H1, copy, CTA and the CSS rings/glow circles remain, but the hero shows an empty ring with no orb (home_desktop_nogl_atf.png). On mobile this triggers finding 1.
- Crawlers and no-JS users: the H1 and copy are in the DOM, so text content is indexable. The orb is decorative only. Note: Googlebot-style rendering may show the empty-ring fallback.
