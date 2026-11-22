# Action Plan: domvesta.de

*2026-10-30 · Health score 55/100 · See FULL-AUDIT-REPORT.md for evidence*

## How this plan is ordered

The plan is ordered by dependencies, then by priority. Most of the high-impact work (schema, Google Business Profile, directory listings, footer address line) needs **one client decision first**: which address, phone, email, legal form and service area are official. So Phase 0 is everything that can ship without the client, and Phase 1 is getting that decision.

Each item lists:
- **Why:** the observation it rests on
- **Needs / Unblocks:** dependencies
- **Failed if:** the check that would show it didn't work
- **Watch:** a leading indicator you can track without re-running the audit

---

## Phase 0: Technical fixes, no client input (Week 1)

### 0.1 robots.txt + sitemap.xml · High · 10 min
- **What:** add `public/robots.txt` (`Allow: /` plus a `Sitemap:` line) and `public/sitemap.xml` listing only `https://domvesta.de/` with lastmod. Content is ready in `findings/sitemap.md`. Leave the noindex legal pages out of the sitemap, and don't `Disallow` them either.
- **Why:** both files return 404, so there is nothing to submit to Search Console.
- **Unblocks:** 0.2.
- **Failed if:** either URL doesn't return 200 after deploy.
- **Watch:** GSC sitemap status "Success, 1 discovered URL".

### 0.2 Search Console + Bing Webmaster Tools · High · 30 min (skip if already done)
- **What:** verify the domain property via a DNS TXT record, submit the sitemap and run URL Inspection on `/`. Import into Bing WMT from GSC; ChatGPT Search and Copilot rely on Bing's index.
- **Why:** nobody has confirmed the homepage is indexed. The earlier draft was deliberately noindexed (see `docs/seo_seitenstruktur.md`).
- **Needs:** 0.1 · **Unblocks:** every later measurement.
- **Failed if:** URL Inspection still says "URL is not on Google" 14 days after requesting indexing.
- **Watch:** GSC impressions for the query "domvesta".

### 0.3 Open Graph / Twitter tags + share image · Medium · 1 h
- **What:** add `og:title`, `og:description`, `og:image` (1200×630), `og:url`, `og:locale=de_DE` and `twitter:card=summary_large_image` to the `index.astro` head.
- **Why:** links shared on WhatsApp and Instagram, the site's own contact channels, show as bare URLs.
- **Failed if:** a WhatsApp or LinkedIn Post Inspector preview shows no image.
- **Watch:** the preview itself.

### 0.4 Custom 404 page · Medium · 30 min
- **What:** `src/pages/404.astro` with the nav, a link home and `noindex`.
- **Failed if:** `/xyz` still shows GitHub's page.

### 0.5 Orb loading + CSS + fonts · Medium · 2–3 h
- **What:**
  - (a) Split the orb out of the main script and load it with `import()` after first paint or on idle. Use named three.js imports and cap the mobile pixel ratio at about 1.5.
  - (b) Set `build.inlineStylesheets: "always"`.
  - (c) Preload the Archivo latin woff2.
- **Why:** mobile LCP is 2.6 s, against a 2.5 s target, and TBT is 110 ms, mostly from the 138 KB gz orb bundle executing at load.
- **Failed if:** mobile Lighthouse LCP isn't below 2.5 s or TBT doesn't drop. Rebuild first, because the local `dist/` is stale.
- **Watch:** Lighthouse mobile LCP/TBT; CrUX INP once there's enough traffic.

### 0.6 Small hygiene · Low · 30 min total
- **Trailing slashes:** add them to the legal links in `Nav.astro` (`legalHref`) and `index.astro:662-663`.
- **No-JS fallback:** scope `.reveal { opacity: 0 }` to `@media (scripting: enabled)` (`index.astro:2255`).
- **Legal pages:** add a self-canonical in `LegalPage.astro`.
- **Referrer:** add `<meta name="referrer" content="strict-origin-when-cross-origin">`.
- **Heading level:** fix the H2→H4 jump in Datenschutz section 08.

### 0.7 Mobile visual fixes · Medium · 1–2 h
- **What:**
  - Give the header a background once the page is scrolled; headings currently slide under the logo.
  - Clip the hero's fallback rings so the page doesn't overflow sideways without WebGL.
  - Raise footer and legal link tap targets to ≥24 px.
- **Failed if:** at 390 px with WebGL off, `scrollWidth` is still greater than 390.

---

## Phase 1: Client decisions + legal texts (Week 1, in parallel)

### 1.1 One official set of contact details · High · a 30-minute call
Ask Joshua and Ben to confirm:
- **Address:** the site uses Hermann-Allmers-Weg 3; ProvenExpert has Damm 33 and bensiefkes.de has Raiffeisenstraße 23. Is it a public office or a home office? A home office means hiding the address on Google Business Profile.
- **Phone:** which number is primary, 0176 45179132 or 0172 7856681? Is the second one WhatsApp only?
- **Email:** is info@domvesta.de the public address for everything?
- **Legal form:** Domvesta GbR? Does the § 34d registration also need to cover Joshua?
- **Service area:** Oldenburg, Weser-Ems, Niedersachsen or nationwide?
- **Scope:** do they also offer the property manager's *own* insurance (Vermögensschadenhaftpflicht)? That decides whether to target generic "Versicherung Hausverwaltung" searches at all.
- **Partners:** how many providers do they compare, and can partners be named?

**Unblocks:** 2.1, 2.2, 2.3, 2.4, 3.1.

### 1.2 Legal text corrections · Urgent, not SEO · client / counsel
All three issues below were verified in the source:
- **Wrong host:** the Datenschutz names **OVH** as host (`DatenschutzText.astro:91-95`), but the site runs on GitHub Pages.
- **Seal that doesn't exist:** it describes an embedded **ProvenExpert seal** (`:458-470`); the site only has a link.
- **Defunct link:** the Impressum links the **EU ODR platform** (`ImpressumText.astro:57`), which shut down on 20 July 2025.

The Calendly, Instagram and WhatsApp sections should also be checked against what the site actually does. This is not legal advice; route it to whoever generates the legal texts.

---

## Phase 2: Entity clarity (Weeks 2–3, after 1.1)

### 2.1 Definition passage + footer address line · High · 1 h + copy approval
- **What:**
  - Hero eyebrow or subline along the lines of: "Energie- & Versicherungsmakler aus Oldenburg für WEG- und Mietverwaltungen".
  - Footer line with name, address, phone and "Versicherungsmakler nach § 34d GewO, IHK Oldenburg".
  - One sentence on the service area.
- **Why:** the indexable page names neither category nor city. Three audits (content, GEO, SXO) found this independently.
- **Needs:** 1.1 · **Unblocks:** brand searches that also mention the category or city.
- **Failed if:** in 6–8 weeks, GSC shows no impressions for queries containing "makler" or "oldenburg".
- **Watch:** GSC queries report filtered to "oldenburg" and "makler".

### 2.2 Title + meta description · Medium · 15 min + approval
- **What:** put category and region in the title (≤60 characters) and write a 140–155 character description with a call to action. Drafts are in `findings/technical.md` and `findings/content.md`.
- **Failed if:** GSC CTR for brand queries stays below about 30% once there are impressions.

### 2.3 JSON-LD graph · High · 45 min
- **What:** add `buildSchema()` in `src/data/site.ts` and `src/components/JsonLd.astro`, included only in the `index.astro` head. Ready-to-use code is in `findings/schema.md`.
- **Use:**
  - InsuranceAgency, WebSite and the two Person entries
  - `sameAs` pointing to Instagram and ProvenExpert, plus Google Business Profile and LinkedIn once they exist
- **Don't add:** FAQPage or Review/AggregateRating.
- **Needs:** 1.1.
- **Failed if:** validator.schema.org reports errors, or the Rich Results Test can't parse it.
- **Watch:** GSC Enhancements once detected. No rich result is expected; the value is entity understanding.

### 2.4 Google Business Profile + core listings · High · half a day
- **What:**
  - **Google Business Profile:** set it up as a service-area business with primary category Versicherungsmakler. Add Energieberater only if it's accurate. Use Calendly as the booking link, add WhatsApp, and hide the address if it's a home office.
  - **Other listings:** Bing Places, Apple Business Connect, a LinkedIn company page.
- **Needs:** 1.1.
- **Failed if:** the profile isn't verified within 3 weeks.
- **Watch:** GBP Performance → searches and calls.

### 2.5 Fix the off-site details · High · 1–2 h
- **ProvenExpert:** correct the address, category ("Immobilienmakler" → Versicherungsmakler) and description. Better still, create a separate Domvesta profile linked to Ben's.
- **bensiefkes.de:** fix its address and add a visible "Jetzt als Domvesta" link to domvesta.de. Only 301 it if Ben's personal brand is being retired.
- **frankwillers.com:** ask him to link the "Domvesta GbR" mention.
- **Testimonial clients:** ask BKM Immobilien and Carlo Kuhnert for a reference link.
- **Failed if:** a search for the business name plus "Oldenburg" still shows conflicting addresses after 4 weeks.
- **Watch:** Bing WMT inbound links count.

---

## Phase 3: Content depth (Month 2)

### 3.1 Expand both service sections · High · client facts + 2–3 h writing
- **What:** add 150–250 words each, written from the founders' facts. Leave the d-only/m-only variants to the user's copy process.
  - **Strom & Gas:** Allgemeinstrom, Heizgas and heat-pump electricity, bundling supply points, fixed vs. flexible terms, Abrechnung date, Beschluss.
  - **Versicherungen:** state clearly that it covers the managed *buildings*, then Wohngebäude (Elementar, Unterversicherung, gleitender Neuwert), Grundbesitzerhaftpflicht, Rahmenvertrag and claims handling.
- **Needs:** 1.1 (scope answer).
- **Failed if:** GSC shows no non-brand impressions for WEG, Allgemeinstrom or Wohngebäude terms 8 weeks after deploy.
- **Watch:** GSC non-brand impressions.

### 3.2 FAQ expansion · Medium · 2–3 h
- **What:** add 4–6 questions:
  - Is a Beschluss needed?
  - Does the manager get a commission?
  - What's the minimum portfolio size?
  - Which insurances do you cover?
  - What's a Rahmenvertrag?
  - Which region do you serve?
- **Answers:** 40–80 words each, naming "Domvesta" with one concrete fact. Avoid "unabhängig". No FAQPage schema.
- **Watch:** ChatGPT and Perplexity answers to "Versicherungsmakler für Hausverwaltungen Oldenburg", checked by hand monthly.

### 3.3 Headings with topic words · Medium · 1 h + approval
- **What:** keep the slogan tone but add the topic, e.g. "Versicherungen für Ihre Objekte. Passender Schutz." Where the d-only/m-only heading variants are near-identical, use one.

### 3.4 Visible trust · Medium · 1 h
- **What:**
  - Show the founders' full names and a credential outside the collapsed cards.
  - Show § 34d next to the team.
  - Show the ProvenExpert score with source and date, honestly attributed.
  - Add a second, lower-effort call to action, "Verträge prüfen lassen".

---

## Phase 4: Growth + monitoring (ongoing, trigger-based)

- **4.1 Service pages:** build them when each service has about 800+ words of real content. This is the trigger already set in `docs/seo_seitenstruktur.md`. Page specs are in `findings/sxo.md`: `/strom-gas-hausverwaltung` and `/gebaeudeversicherung-hausverwaltung`. Optionally add a regional page for Oldenburg / Weser-Ems; no Hausverwaltung-specialist broker currently ranks there.
- **4.2 Guide articles:** Allgemeinstrom in der WEG; supplier switching and Beschluss; when a Rahmenvertrag pays off; avoiding Unterversicherung. "Allgemeinstrom WEG" is won by guides, not service pages.
- **4.3 Brand disambiguation:** 2–3 short YouTube explainers under the Domvesta name; a trademark check on "Domvesta".
- **4.4 Associations and directories:** VDIV regional chapters, Haus & Grund, AfW/BVK, IHK Oldenburg, wlw.de, Gelbe Seiten, Das Örtliche, 11880. Do these after 1.1, so the details are identical everywhere.
- **4.5 Re-measure:**
  - After the Phase 0 deploy, run `/seo drift baseline https://domvesta.de/`.
  - Re-run PSI with an API key for field INP.
  - Check Common Crawl again after the next release.
  - Re-run this audit in about 3 months.

## Deliberately not recommended

- **FAQPage schema:** retired for all sites in May 2026.
- **Review markup on the testimonials:** self-serving reviews are not eligible.
- **HowTo schema:** deprecated in 2023.
- **Splitting into sub-pages now:** pages would be too thin, which `docs/seo_seitenstruktur.md` already decided.
- **Chasing generic "Versicherungsmakler Oldenburg":** those searches are mostly private customers, a poor fit.
- **WebMCP, ai-catalog.json or Markdown delivery:** no value for a static brochure site on GitHub Pages.
- **Blocking AI training crawlers:** allowing them helps a new brand whose name is already taken. This is the owner's call; declare it in robots.txt either way.
