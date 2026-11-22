# SEO Audit: domvesta.de

*Audit date: 2026-10-30 · Live site at commit c88875a · 11 specialist audits (technical, content, schema, sitemap, performance, visual, GEO, agentic, local, backlinks, SXO) · Per-category detail in `findings/`, screenshots in `screenshots/`*

## Executive summary

**SEO Health Score: 55 / 100**

**Business type:** B2B service-area business. Domvesta is an energy and insurance broker (Energie- und Versicherungsmakler, § 34d GewO) in Oldenburg, serving property managers (Hausverwaltungen).

**Site:** 3 pages on a static Astro 7 build hosted on GitHub Pages. Only `/` is indexable; `/impressum/` and `/datenschutz/` are deliberately `noindex, follow`.

The technical base is sound. The homepage is server-rendered (all ~940 words are in the HTML), redirects are clean single hops, layout shift is near zero, desktop Lighthouse scores 100 and mobile 92. Nothing blocks indexing, so there are **no Critical findings**.

The weak spot is entity clarity. Search engines and AI assistants can't tell from the indexable page who Domvesta is, what kind of business it is or where it works:

- **The words are missing.** The homepage never says "Makler", "Oldenburg" or "§ 34d".
- **There is no structured data.** No JSON-LD, Open Graph or `sameAs` links exist anywhere on the site.
- **The contact details conflict.** The business shows 3 different Oldenburg addresses, 2 phone numbers and 2 email addresses across the web.
- **The brand name is taken.** "Domvesta" mostly belongs to a Moscow bridal salon (on YouTube) and a Bulgarian nursing home (domvesta.com).
- **Google can't confirm the business.** No Google Business Profile was found, and the only backlink comes from Ben Siefkes' personal ProvenExpert profile.

Each of these is fixable, and most fixes are cheap. Several of them depend on one client decision: which address, phone number, legal form and service area are official.

**Separate from SEO, and urgent:** the privacy policy names OVH as the host (the site runs on GitHub Pages) and describes an embedded ProvenExpert seal that doesn't exist. The Impressum still links the EU's dispute-resolution platform, which shut down on 20 July 2025. All three were verified in the source. They look like text carried over from bensiefkes.de and should go to whoever maintains the legal texts. This is not legal advice.

### Score breakdown

| Category | Weight | Score | Source |
|---|---|---|---|
| Technical SEO | 22% | 62 | technical.md |
| Content Quality | 23% | 47 | content.md |
| On-Page SEO | 20% | 60 | technical.md rated 66; lowered because the SXO and GEO audits each found the missing category and location keywords |
| Schema / Structured Data | 10% | 5 | schema.md |
| Performance (CWV) | 10% | 90 | performance.md (lab only, no field data) |
| AI Search Readiness | 10% | 45 | geo.md, agentic.md |
| Images | 5% | 85 | technical.md, visual.md: all 3 images have alt text, dimensions, srcset, lazy loading and WebP; no share image |
| **Weighted total** | | **55** | |

Side scores (not weighted): Local SEO 31, SXO gap 38, agent-UX heuristic 100.

### Top 5 issues

1. **The homepage never states category, location or registration.** "Makler", "Oldenburg" and "§ 34d" each appear 0 times, and that information sits only on the noindexed Impressum.
2. **There is no structured data at all.** Even an exact search for the name gives Google nothing to tie "Domvesta" to an insurance agency in Oldenburg.
3. **The business's contact details conflict across the web (the name, address and phone set, "NAP").**

   | | domvesta.de | ProvenExpert | bensiefkes.de |
   |---|---|---|---|
   | Address | Hermann-Allmers-Weg 3 | Damm 33 | Raiffeisenstraße 23 |
   | Phone | 0176 45179132 (contact section), 0172 7856681 (Impressum, WhatsApp) | 0172 7856681 | 0172 7856681 |
   | Email | info@domvesta.de | | finanzen@bensiefkes.de |

   ProvenExpert also labels Ben as an "Immobilienmakler".
4. **The service sections are too thin for their searches.** Strom & Gas has 65 words and Versicherungen 74. "WEG", "Allgemeinstrom" and "Wohngebäudeversicherung" don't appear in the body copy. The pages that win these searches have 900–4,000 words each.
5. **Indexing can't be confirmed.** There is no robots.txt or sitemap, and Search Console / Bing Webmaster Tools setup is unknown. A search for "domvesta" found nothing in the tools available, so indexing needs to be checked in Search Console.

### Top 5 quick wins

1. **Add `public/robots.txt` and `public/sitemap.xml`** (5 min; both files are ready in `findings/sitemap.md`). Then verify the domain in Search Console and Bing Webmaster Tools and submit the sitemap.
2. **Add the JSON-LD graph** (about 45 min; ready in `findings/schema.md`). It describes InsuranceAgency, WebSite and the two Person entries, built from `src/data/site.ts`.
3. **Add Open Graph and Twitter tags plus a 1200×630 share image.** Links shared on WhatsApp and Instagram currently show as bare URLs.
4. **Add a custom `src/pages/404.astro`.** Unknown URLs currently show GitHub's generic error page.
5. **Add one sentence to the hero subline** (pending copy approval), along the lines of "Energie- & Versicherungsmakler aus Oldenburg für WEG- und Mietverwaltungen". Add a matching footer line with the address and § 34d registration.

---

## Technical SEO (62)

**What works**
- http→https and www→apex each take one 301 hop.
- The page is static and server-rendered, with no JS needed for content.
- `lang="de"`, the viewport tag, a homepage canonical and one H1 per page are all in place.
- AI and search crawlers (14 user agents tested) all get identical 200 responses.

| Sev | Finding | Fix |
|---|---|---|
| High | No robots.txt and no sitemap: every variant returns 404 | `public/robots.txt` + `public/sitemap.xml` listing only `/`, since the legal pages are noindex |
| Medium | No custom 404; unknown URLs show GitHub's "Page not found" | `src/pages/404.astro` with nav and `noindex` |
| Medium | No Open Graph or Twitter meta | Add to `src/pages/index.astro` head (~line 219) with a share image |
| Medium | `.reveal { opacity: 0 }` hides content until JS adds `.in`. Google renders JS, so the risk is limited to no-JS clients | Scope it to `@media (scripting: enabled)` or an `html.js` class (`index.astro:2255`) |
| Medium | Legal pages have no self-canonical (`LegalPage.astro`) | Add one; keep the `noindex` |
| Low | Internal links to `/impressum` and `/datenschutz` take a 301 hop (verified) | Add trailing slashes in `Nav.astro` (`legalHref`) and `index.astro:662-663` |
| Low | No security headers, and GitHub Pages can't set them | Add `<meta name="referrer" content="strict-origin-when-cross-origin">`. A full fix needs Cloudflare in front. Confirm "Enforce HTTPS" is on |
| Low | Every asset, including hashed `/_astro/*` files, has a 10-minute cache TTL | Not fixable on GitHub Pages alone; a Cloudflare cache rule would fix it |
| Info | Hreflang isn't needed. IndexNow is optional for a single page | n/a |

## On-Page SEO (60)

| Sev | Finding | Fix |
|---|---|---|
| High | No category or location keyword anywhere on the indexable page | A definition sentence in the hero subline, a footer NAP line and the title (see Content) |
| Medium | The title (61 chars) has no "Makler" or location. The meta description (122 chars) repeats the title, capitalises "Fristgerechte" mid-sentence and has no call to action | Rewrites in `findings/technical.md` and `findings/content.md` |
| Medium | Headings are slogans with no topic words. The H1 lacks "Hausverwaltung"; the insurance H2 lacks "Versicherung"; "Weniger Aufwand" appears in 3 headings | Add the topic to each heading, client-approved |
| Medium | Plain-text extractors (many AI crawlers) read the d-only/m-only variants as duplicated headings, e.g. "Hohe Preise rechtfertigen Preise rechtfertigen…" | Use a single variant where the two are near-identical |
| Low | Thin internal linking: only anchors and the legal pages | Fix comes with service pages later |
| Low | `/datenschutz/` section 08 jumps from H2 to H4 | Fix the heading level |

## Content Quality (47)

E-E-A-T is 46: Experience 45, Expertise 40, Authoritativeness 35, Trust 62.

**What works**
- The FAQ discloses the commission model openly.
- The founders are named and shown in photos.
- Both testimonials come from named Hausverwaltungen.
- The Impressum is complete for a § 34d broker.
- The portal mock-up is honestly labelled, and the copy has its own voice with no AI-writing problems.

| Sev | Finding | Fix |
|---|---|---|
| High | Service sections are thin (65 and 74 words) and miss the topic terms (WEG, Allgemeinstrom, Wohngebäude, Grundbesitzerhaftpflicht) | 150–250 words per section from facts the founders supply |
| High | The page never says what Domvesta is: Makler, Oldenburg and § 34d are absent | One or two sentences in the hero or team section |
| High | **Ambiguous insurance intent.** Most "Versicherung(smakler) Hausverwaltung" searches want the manager's own insurance (Vermögensschadenhaftpflicht under § 34c). Domvesta insures the managed buildings, and the page doesn't say which it means | State it explicitly. **Client decision:** do they also offer the manager's own insurance? |
| Medium | The FAQ covers process only and its answers are 16–28 words. Nothing on Beschluss (owner resolution), whether the manager gets a commission, service area, minimum size or broker status | Add 4–6 answers of 40–80 words, each naming Domvesta. **No FAQPage schema** (see Schema) |
| Medium | Founder credentials are hidden in collapsed cards that show first names only | Show full name and a one-line credential outside the toggle |
| Medium | The best third-party proof (ProvenExpert 4.91/5) isn't shown, and it is Ben's personal profile | Show it attributed honestly, or create a Domvesta profile first |
| Medium | Unclear whether Domvesta compares the whole market or uses fixed partners | Say how many providers are compared; name partners if the client agrees |
| Low | Testimonials are generic: no named BKM contact, no concrete result | Ask the clients for one named contact and one real fact |

## Schema / Structured Data (5)

No JSON-LD, Microdata or RDFa on any page.

**Recommended:** one homepage `@graph` built from `src/data/site.ts` via `src/components/JsonLd.astro`. It contains:
- `InsuranceAgency` (`#organization`) with address, contactPoint, areaServed, the § 34d identifier, founders, an OfferCatalog for both services and `sameAs`
- `WebSite`
- Two `Person` entries

The full code is in `findings/schema.md`. It is **blocked on the NAP decision**: which phone goes first, and whether the address stays public.

- **No FAQPage:** FAQ rich results were retired for all sites on 7 May 2026, and any AI-citation benefit is unconfirmed. Keep the FAQ as HTML.
- **No Review/AggregateRating:** don't mark up the two testimonials or Ben's ProvenExpert rating. Self-serving reviews on your own Organization/LocalBusiness are not eligible for review snippets.
- **None on legal pages:** they are noindex, and a one-page site doesn't need BreadcrumbList.

## Performance (90)

Lab data only: PageSpeed Insights was rate-limited and there is no CrUX field data, so this is local Lighthouse 12.8.2.

| Metric | Mobile | Desktop |
|---|---|---|
| Score | 92 | 100 |
| LCP | **2.6 s** (H1 text) | 0.4 s |
| TBT (INP proxy) | 110 ms | 0 ms |
| CLS | 0.002 | 0.006 |

| Sev | Finding | Fix |
|---|---|---|
| Medium | The three.js orb bundle (558 KB raw / 138 KB gz) runs at load and is the likely cause of mobile TBT | Split the orb from the nav and scroll code, `import()` it after first paint, use named imports, cap the mobile pixel ratio at about 1.5 |
| Medium | 2 render-blocking stylesheets, an estimated ~1 s mobile saving | `build.inlineStylesheets: "always"` in `astro.config.mjs` |
| Medium | No font preload: Archivo (90 KB) is found only after the CSS loads | Preload the Archivo latin woff2 |
| Low | 10-minute TTL on hashed assets | GitHub Pages limitation (see Technical) |

## Images (85)

All 3 content images have alt text, width and height, `srcset`, lazy loading and WebP. The only gap is the missing 1200×630 Open Graph share image.

## AI Search Readiness (45)

| | Score |
|---|---|
| Citability | 35 |
| Structure | 60 |
| Multi-modal | 35 |
| Authority & brand | 25 |
| Technical access | 72 |

The agent-UX heuristic scored 100/100: 0 unnamed interactive elements, and the scroll JS doesn't break anchors. The Lighthouse agentic fraction couldn't be measured because PSI was rate-limited.

| Sev | Finding | Fix |
|---|---|---|
| High | **Brand collision.** On YouTube, the top 10 "domvesta" results are a Moscow bridal salon; domvesta.com is a Bulgarian nursing home; there's no Wikidata entry | Always pair the name with its category and city. Build GBP, LinkedIn and YouTube presence; consider a trademark check |
| High | No entity definition on the page and no structured data | See On-Page and Schema |
| Medium | FAQ answers are short, say "wir" instead of "Domvesta" and give few facts | See Content |
| Low | An extraction tool dated the page 2021-01-01 because of the text "Seit 2021" | Add `dateModified` in JSON-LD |
| Low | No llms.txt; Google ignores it | Optional |
| Info | No robots.txt, so all crawlers are allowed. The recommendation is to keep allow-all, including training crawlers, since that helps a new brand whose name is already taken | Declare it explicitly in robots.txt |

## Local SEO (31, not weighted)

| Sev | Finding | Fix |
|---|---|---|
| High | 3 addresses, 2 phones and 2 emails across domvesta.de, ProvenExpert and bensiefkes.de. According to `site.ts`, the client supplied the site's address in October 2026, so the external listings are probably outdated | Client confirms one set of details; correct ProvenExpert and bensiefkes.de |
| High | No Google Business Profile found. Google itself couldn't be checked, so confirm in Maps | Create one as a service-area business with primary category Versicherungsmakler; hide the address if clients don't visit |
| High | The homepage doesn't name a service area | Add one visible sentence: Oldenburg / Weser-Ems / Niedersachsen / bundesweit |
| Medium | ProvenExpert is under Ben's personal brand in a real-estate category; its reviews are mostly private finance clients | Create a separate Domvesta profile; collect reviews from Hausverwaltungen |
| Medium | The § 34d registration covers Ben only; Domvesta's legal form isn't shown (frankwillers.com calls it "Domvesta GbR") | Verify with counsel |
| Medium | Directory listings to add once the details are fixed: Bing Places, Apple Business Connect, Gelbe Seiten, Das Örtliche, 11880, wlw.de, the IHK Oldenburg directory, VDIV chapters, LinkedIn, Xing | |

**Opportunity:** the SXO audit found no broker specialising in Hausverwaltungen for Oldenburg, Bremen or Weser-Ems. Search results for "Energiemakler Oldenburg" show only energy-consultant directories.

## Backlinks (no score, too little data)

Common Crawl doesn't include the domain yet, and no Wayback snapshots exist. The one verified backlink is ProvenExpert's (dofollow, anchor "Domvesta").

Opportunities, in order:
1. bensiefkes.de: add a visible link to domvesta.de (it is live and doesn't link today).
2. frankwillers.com: it mentions "Domvesta GbR" without a link.
3. BKM Immobilien and Carlo Kuhnert: ask each for a reference link.
4. A Domvesta ProvenExpert profile.
5. Google Business Profile, plus the Instagram bio link.
6. IHK and directory listings.
7. VDIV / Haus & Grund / AfW / BVK associations.
8. Guides pitched to Hausverwaltung blogs and the NWZ.

## Search Experience (SXO gap 38, not weighted)

In 14 searches, energy and insurance queries had **completely separate winners**, and every winning page covers a single topic. The homepage works as a brand and booking hub but can't win non-brand searches on its own.

| Persona | Score |
|---|---|
| Owner of a small WEG-Verwaltung | 66 |
| Objektbetreuer at a larger firm | 49 |
| Verwaltungsbeirat | 33 |
| Manager looking for their own liability insurance | 31 |

This agrees with the decision in `docs/seo_seitenstruktur.md` (12 Oct 2026): stay one-page for now and add service pages once there's real content for them. The SXO audit adds concrete page specs and a list of guide-article topics (`findings/sxo.md`). Its other homepage quick wins: a second, lower-effort call to action ("Verträge prüfen lassen"), and FAQ answers for the Beirat on Beschluss and Provision.

## Visual / Mobile

**What works**
- On mobile, the H1, subline and CTA are all above the fold.
- No overlays.
- No visible layout shift.
- The mobile menu works.
- The orb is decorative; text is indexable without WebGL.

| Sev | Finding | Fix |
|---|---|---|
| Medium | On mobile while scrolling, the header has no background, so section headings slide under the logo and icons (`screenshots/home_mobile_scroll50.png`, verified) | Add a backdrop or solid background once scrolled |
| Medium | On mobile **without WebGL**, the page scrolls sideways (scrollWidth 481 px against 390 px) and the burger menu is off-screen | Clip the orb's fallback rings (`overflow: clip` on the hero) |
| Low | Footer and legal links are 15–18 px tall; the desktop WhatsApp button is 35 px | Raise to ≥24 px (WCAG 2.2 AA) |
| Low | At 1440 px, the full stop after "Ansprechpartner." touches the orb wireframe | Cosmetic |

---

## Limitations

- **No Google data:** no Search Console, GA4 or CrUX credentials and no PSI key, so performance is lab data only and indexing is unverified.
- **No Google.de SERP view:** the SXO and GEO searches used non-Google or US-based search, so local-pack results, People Also Ask boxes and AI Overviews weren't observed.
- **No paid data:** no backlink metrics (Moz or DataForSEO) and no search-volume data.
- **Inconclusive searches:** directory and Google Business Profile presence were checked by search patterns only.
- **Rating method:** GEO platform scores are predictions from evidence, not live AI queries.
