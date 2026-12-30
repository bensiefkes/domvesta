# Domvesta website

Static marketing site for Domvesta (energy brokerage, Strom & Gas), live at https://domvesta.de. Astro 7, plain CSS, a little TypeScript. No backend, no CMS, no contact form.

**Every push to `main` goes live within minutes** (`.github/workflows/deploy.yml`, GitHub Pages). There is no staging site.

## Working with the owners

The owners are not developers. Reply in German, in plain language, without jargon. After a change, say what is different on which page and how to check it.

- Work on a branch and open a pull request. Never push to `main` directly, and merge only when the owner explicitly asks to publish.
- Do what was asked and nothing else: no redesigns, dependency upgrades or refactorings on the side.
- If a request conflicts with a rule below, explain the conflict and ask first.

## Rules for content

- German, formal "Sie". Short, concrete sentences.
- **No insurance.** Domvesta stopped offering it in November 2026. Never mention Versicherungen, Versicherungsmakler or § 34d, on any page. Older docs and the git history still do; ignore that.
- **Never invent facts:** no made-up testimonials, customer numbers, savings, certificates, partners, prices or contact details. If something is missing, ask.
- **No savings promises.** The texts deliberately say that savings are not guaranteed, that flexible prices can rise and that Domvesta receives a commission from the supplier. Keep these statements.
- Existing wording is approved by the owners. Change only the texts you were asked to change; suggest other improvements instead of making them.
- **Legal pages** (Impressum, Datenschutz): change only on explicit request, and recommend a legal check.
- **New third-party services** (analytics, embedded maps or videos, chat, forms, external fonts) affect the Datenschutzerklärung and possibly cookie consent. Point this out before adding one. Fonts and images are self-hosted on purpose.

More background: `PRODUCT.md` (business, audiences, tone) and `DESIGN.md` (colors, type, components). Read `DESIGN.md` before visual changes.

## Where things are

| What | Where |
|---|---|
| Email, phone, WhatsApp, Instagram, Calendly link, Impressum data | `src/data/site.ts` |
| Texts that differ between `/hausverwaltungen/` and `/gewerbe/`, FAQ, testimonials | `src/data/audiences.ts` |
| Texts that are the same on both, and the page structure | `src/components/AudiencePage.astro` |
| Start page `/` (choice between the two audiences) | `src/pages/index.astro` |
| Header, footer, meta tags, page script | `src/layouts/Site.astro` |
| Impressum and Datenschutz texts | `src/components/legal/` |
| Layout and header of the legal pages and the 404 page | `src/layouts/LegalPage.astro`, `src/components/Nav.astro` |
| Styles of the start page and both audience pages | `src/styles/site.css` |
| Clickable portal example (fictional data) | `src/scripts/portal.ts` |
| Animated orb (three.js) | `src/scripts/orb.ts`, `src/components/EnergyOrb.astro` |
| Icons, logo | `src/components/icons.ts`, `src/components/Mark.astro` |
| Images, sitemap, robots.txt, domain (`CNAME`, do not touch) | `public/` |

The two phone numbers are intentional: 0176 … is the contact number, 0172 … is WhatsApp and Impressum.

## Commands

Node 22.12 or newer.

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # type check
npm run build     # production build into dist/
npm run preview   # serve the build
```

AI agents: start the dev server in the background with `npx astro dev --background`; manage it with `npx astro dev stop`, `status` and `logs`.

**Before every pull request:** `npm run check` and `npm run build` must pass without errors. GitHub runs the same two on every pull request (`.github/workflows/check.yml`). The warning about chunks over 500 kB is expected (three.js). For visual changes, also look at the affected pages at about 390, 768 and 1440 px width.

## Pitfalls

- **`site.css` is layered.** Later blocks override earlier ones, so the order matters. Edit the last occurrence of a selector or add a rule at the end. Do not reorder, merge or "clean up" the file.
- **`/gewerbe/` has its own accents** through `body[data-page="gewerbe"]`. Check both audience pages after a style change.
- **Lost spaces:** a line break between text and an inline element such as `<a>` renders without a space. Write `{" "}` at the end of the line.
- **Old browsers must keep working** (TV and meeting-room displays, Chromium 80+). Do not use `margin-inline`/`padding-block`, `color-mix()`, the separate `translate`/`rotate`/`scale` properties or `not (… or …)` media queries. `aspect-ratio` needs a fallback. `svh` is fine; `postcss.config.mjs` converts it. Leave `cssTarget` in `astro.config.mjs` as it is.
- **No vendor prefixes by hand.** Write only the standard property; the build adds prefixes.
- **Long German words** overflow on phones. Use a soft hyphen: `&shy;` in markup, the character U+00AD in TypeScript strings and props.
- **Links to own pages** end with a slash: `/gewerbe/`.
- **Several logos on one page:** give each `Mark` its own `uid`.

## Checklists

- **New page:** file in `src/pages/`, own title and description, entry in `public/sitemap.xml` (maintained by hand), link from the navigation or footer.
- **New image:** WebP in `public/`, sensible size (existing pattern: an 800 px version plus a larger one via `srcset`), `width`, `height` and a German `alt` text.
- **New start page headline:** `public/og.jpg` (preview image for WhatsApp and others) is a picture of the old one and needs replacing too.

## Astro documentation

https://docs.astro.build: [routing](https://docs.astro.build/en/guides/routing/), [components](https://docs.astro.build/en/basics/astro-components/), [styling](https://docs.astro.build/en/guides/styling/).
