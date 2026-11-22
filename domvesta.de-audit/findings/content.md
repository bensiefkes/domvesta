# Content Quality & E-E-A-T: domvesta.de

*Audit date: 2026-10-30 · Scope: https://domvesta.de/ (plus /impressum/ and /datenschutz/ for trust signals) · Method: live fetch via render_page.py (raw mode, not an SPA), cross-checked against local source. The live HTML matches `src/pages/index.astro` at commit c88875a.*

## Scores

| Metric | Score |
|---|---|
| **Content Quality (overall)** | **47 / 100** |
| E-E-A-T composite (internal weighting) | 46 / 100 |
| AI citation readiness | 38 / 100 |
| Readability (B2B audience) | 75 / 100 |
| Metadata templating risk | low (templated_ratio 0.0) |

How the overall score is weighted: E-E-A-T 35%, topical depth and intent match 25% (scored 35), keyword and heading optimization 10% (scored 45), readability 10% (scored 75), AI citation readiness 10% (scored 38), originality 5% (scored 70), freshness and metadata 5% (scored 65).

### E-E-A-T breakdown

| Factor | Weight | Score | Basis |
|---|---|---|---|
| Experience | 20% | 45 | Founders' years in the industry (2019, 2021). Two real testimonials from Hausverwaltungen, one naming "Ben und Joshua". No case example, no figures, no first-hand process detail. |
| Expertise | 25% | 40 | Specialisms are listed (Wohngebäude, Grundbesitzerhaftpflicht, Rahmenverträge, PV/Wärmepumpe), but they sit in collapsed `<details>` cards that show only first names. No qualifications. The copy shows almost no domain knowledge: the only expert content is the line "Festpreis oder flexible Konditionen". |
| Authoritativeness | 25% | 35 | ProvenExpert has 4.91/5 from 56 reviews, but the page only links to it and never shows the number. The profile is Ben's personal one, the reviews are mostly B2C finance, and the profile now introduces him as an "Immobilienmakler". No partners, memberships or press are named. |
| Trustworthiness | 30% | 62 | Strong: the Impressum has the § 34d registration number, IHK and the professional liability insurer. The FAQ discloses that Domvesta is paid by provision. Founders are named with a photo, and email, phone and WhatsApp are all given. Weak: the Datenschutz names the wrong hosting provider, the site uses two phone numbers, Ben's address differs across three places on the web, the homepage never mentions Makler status or the § 34d registration, and the Impressum links the ODR platform, which has been shut down. |

Weighted: 0.20×45 + 0.25×40 + 0.25×35 + 0.30×62 = **46**. These weights are this audit's model. Google publishes no numeric E-E-A-T weights.

## Measurements

- **Word count:** 743 words of main content on desktop and 711 on mobile. Navigation, footer, section counters and the aria-hidden portal mock-up are excluded. Including both d-only and m-only variants, the raw text is 898 words. The page clears the 500-word homepage floor.
- **Per-section words (desktop):** hero 41 · Vorteile 84 · **Strom & Gas 65** · **Versicherungen 74** · Entscheidung 48 · Team 96 · Ablauf 60 · Kundenstimmen 81 · FAQ 150 · Kontakt 44.
- **Readability** (prose in `<p>` only, 69 sentences, 644 words): average sentence length 9.3 words. Flesch-DE (Amstad) is about 34 ("schwer") and the Wiener Sachtextformel about 13. The difficulty comes from compound nouns (2.34 syllables per word, e.g. "Versicherungsgesellschaft", "Rahmenvertragslösung"), not from sentence structure. Only 4 sentences exceed 20 words, there is 1 passive form, and the "Sie" address is consistent. This is fine for a B2B audience. The syllable counting is heuristic, so treat these figures as ±5 points.
- **content_quality.py:** filler 0, AI patterns 0, information density 0.96, repetition 12, overall 95. The tool's patterns are English, so these numbers say little about German copy. My manual review agrees that there are no generic AI tells (details under Info).
- **metadata_template.py** (3 URLs): `site_risk: low`, `templated_ratio: 0.0`, `shared_cta_phrases: {}`. The legal pages have no description, but they are `noindex`, so this does not matter.
- **Keyword occurrences** across the full rendered text:

| Term | Count | | Term | Count |
|---|---|---|---|---|
| Hausverwaltung(en) | 3 (+ title/desc) | | WEG / Eigentümergemeinschaft | **0** |
| Strom / Gas | 10 / 10 | | Allgemeinstrom / Hausstrom / Gewerbestrom | **0 / 0 / 0** |
| Versicherung* | 12 | | Wohngebäudeversicherung | **0** (only "Wohngebäude-" in a collapsed founder card) |
| Gebäudeversicherung | 1 | | Grundbesitzerhaftpflicht | 1 (collapsed card) |
| Rahmenvertr* | 4 | | Vermögensschadenhaftpflicht / Leitungswasser / Elementar | **0** |
| Liegenschaft | 4 | | Makler / Versicherungsmakler / Energiemakler | **0** |
| Unterlagen | 10 | | Oldenburg / any service area | **0** |
| Eigentümerversammlung | 1 | | § 34d | **0** (Impressum only) |

**Verdict on keywords:** nothing is stuffed. Density is low and the d-only/m-only duplication adds only 19 to 55 words. The problem is the opposite: the vocabulary the target audience searches with is missing.

---

## What works

1. **Transparent pricing model.** The FAQ answer "Welche Kosten entstehen?" (`index.astro:193-194`) states plainly that Domvesta is paid by provision from the Versorger or insurer. This is a clear Trust signal in a field where a lot is at stake financially, and it can be quoted as-is.
2. **Real people throughout.** Both founders are named, with a team photo (`index.astro:475-488`), and the testimonials come from named Hausverwaltungen with photos (`index.astro:168-185`).
3. **A complete Impressum for a § 34d intermediary.** It gives the registration number D-G6CT-WLA1I-16, which matches bensiefkes.de, plus the IHK Oldenburg as supervisory authority, the Berufshaftpflicht insurer and the correct "§ 5 DDG" citation.
4. **Honest labeling.** The portal mock-up is captioned "Illustrative Ansicht" (`index.astro:327`), so it is not passed off as a real product screenshot.
5. **A distinct, human voice.** Lines like "Alter Verwalter, ist das einfach!", the crossed-out chores and the short "Sie"-addressed sentences do not read as templated or AI-generated.
6. **A good FAQ format.** Five short questions with direct one- to three-sentence answers. This suits passages and AI answers.
7. **All copy is in the server-rendered HTML.** The scroll animations only reveal text, so crawlers see everything.

---

## Findings

### HIGH-1: The two service lines are too thin for the queries they target

**Evidence**
- The Strom & Gas section (`index.astro:313-414`) has **65 words** of indexable copy, and about half of them are task labels ("Zählerstände melden", "Abschläge ändern" …).
- The Versicherungen section (`index.astro:417-444`) has **74 words**.
- Neither section uses the terms the audience searches with. There are zero mentions of WEG, Allgemeinstrom, Hausstrom, Gewerbestrom, Heizstrom, Wohngebäudeversicherung (as a full word), Leitungswasser, Elementarschäden or Vermögensschadenhaftpflicht.
- "Wohngebäude- und Grundbesitzerhaftpflicht" appears only inside a collapsed founder card (`site.ts:75`).
- For "Versicherung Hausverwaltung" the page gives one sentence on Rahmenverträge (`index.astro:421`). For "Strom Gas Hausverwaltung" it gives one sentence on the portal (`index.astro:318-319`). For "Gewerbestrom WEG" it has nothing.
- Each line therefore gets about a tenth of the 800-word service-page floor. Under the QRG, a searcher looking for a broker for WEG Gebäudeversicherung would not find the main content sufficient for the purpose.

**Fix** (copy is client-approved, so propose it rather than rewrite)
1. **Now, on the one-pager:** add 150–250 words to each service section, built from facts the founders supply:
   - *Strom & Gas:* which delivery points are covered (Allgemeinstrom, Heizstrom/Wärmepumpe, Gas für Zentralheizung); how bundling across Liegenschaften works; the Festpreis vs. flexible trade-off in two or three sentences; how billing dates line up with the WEG-Jahresabrechnung; how Kündigungsfristen are handled.
   - An expert hook worth checking with the founders: the BGH treats a WEG like a consumer for energy contracts if at least one owner is a consumer (VIII ZR 243/13). That makes "Gewerbestrom" a misleading frame for WEG Allgemeinstrom, and explaining it shows real expertise.
   - *Versicherungen:* name the lines actually offered (Wohngebäude with Feuer/Leitungswasser/Sturm/Elementar, Grundbesitzerhaftpflicht, and Gewässerschaden or Vermögensschaden only if offered). Explain what a Rahmenvertrag changes for the Verwalter: one renewal date, one contact, uniform terms per Objekt. Explain how a claim runs.
   - Do not invent services or figures. PRODUCT.md "Only real proof" applies.
2. **Next, dedicated pages:** split into two pages only when each can carry roughly 800 or more words of specific content, as already decided in `docs/seo_seitenstruktur.md` ("Empfehlung für später"). The evidence supports splitting:
   - The two lines share no core terms.
   - One `<title>` has to cover both.
   - The insurance H2 contains neither "Versicherung" nor "Hausverwaltung".
   - Google ranks pages, and a fragment anchor is not a page.

   Suggested URLs are `/strom-gas-hausverwaltung/` and `/versicherungen-hausverwaltung/`, each with its own H1, title, description and FAQ. The homepage sections would then become teasers. Splitting today's 65 and 74 words would create two thin pages, so do not split before the content exists. *SERP overlap and search volume were not measured in this audit; confirm both with keyword data before building.*

### HIGH-2: No entity statement. The page never says what Domvesta is or where it operates

**Evidence**
- In 743 words the homepage never uses "Makler", "Oldenburg", a service area, the legal form, or whether Domvesta works independently or with a fixed set of providers.
- The only description of the business type is "Energie- und Versicherungsmakler", and it sits in the noindexed Impressum (`site.ts:47`).
- The H1 (`index.astro:240`) is a pure slogan.
- AI answer engines and quality raters both need a sentence of the form "X is a Y in Z that does W". There is none.

**Fix:** add one or two plain sentences to the hero lede (`index.astro:245`) or the team lede (`index.astro:488`). For example, once the facts are confirmed:
> "Domvesta ist ein Energie- und Versicherungsmakler aus Oldenburg für Hausverwaltungen und WEG-Verwaltungen [in Nordwestdeutschland / bundesweit]. Ben Siefkes ist als Versicherungsmakler nach § 34d Abs. 1 GewO registriert (Reg.-Nr. D-G6CT-WLA1I-16)."

Only add "unabhängig" or a number of compared providers if it is true.

### HIGH-3: The Datenschutzerklärung contains factually wrong statements

**Evidence**
- `DatenschutzText.astro:91-95` names **OVH GmbH, Köln** as the hosting provider. The site is actually served by **GitHub Pages**: response header `Server: GitHub.com`, A records 185.199.108-111.153, `.github/workflows/deploy.yml` "Deploy to GitHub Pages", delivered through the Fastly CDN.
- `DatenschutzText.astro:458-470` says a "ProvenExpert-Siegel" is embedded and that ProvenExpert can detect visits. The homepage only has a plain outbound link (`index.astro:522-529`); no widget or script is loaded.
- The Newsletter and Zoom sections look like generator boilerplate. Verify that both are actually used.

Inaccurate statements on a trust page undermine the Trust pillar, which carries the most weight, and are a GDPR Art. 13 transparency issue.

**Fix:** have the privacy text corrected. Name GitHub Inc. or Pages and Fastly as processors (including the US transfer and DPF basis), remove or reword the seal section, and drop the sections for tools that are not used. This is a legal text, so route it through whoever maintains it. This audit is not legal advice.

### MEDIUM-1: Headings are slogans and carry little topical meaning; one H3 is duplicated

**Evidence** (heading outline)
- H1 "Strom. Gas. Versicherung. Ein Ansprechpartner. Weniger Aufwand." does not contain "Hausverwaltung". That word sits in the eyebrow span outside the H1 (`index.astro:238`).
- H2 "Passender Schutz. Weniger Aufwand." (`index.astro:420`) contains no form of "Versicherung".
- "Weniger Aufwand" appears in three headings (H1, the insurance H2, and the contact H2 at `index.astro:637`).
- The H3 "Unterlagen griffbereit" appears twice: as a benefit card (`index.astro:41`) and as Strom & Gas row 01 (`index.astro:114`).
- Passage-level ranking depends on headings that describe their section.

**Fix:** keep the slogan as the visual line and add the subject. Examples: "Strom und Gas für Hausverwaltungen. Digital geordnet." and "Gebäudeversicherung für Hausverwaltungen. Passender Schutz." Alternatively, move the eyebrow "Für Hausverwaltungen" inside the `<h1>`. Rename energy row 01 to something like "Verträge & Abrechnungen". These are proposals for the client to approve.

### MEDIUM-2: The strongest third-party proof is hidden and does not match the page

**Evidence**
- The trust box (`index.astro:514-530`) links to ProvenExpert but does not show the score. Live, the profile shows **4,91 / 5 from 56 reviews** ("Sehr Gut").
- The profile's introduction now reads "Als Immobilienmakler in Oldenburg …" and lists **Damm 33, 26135 Oldenburg**. It does mention Domvesta and Hausverwaltungen, which helps corroborate the brand.
- ProvenExpert's own summary says the reviews are mostly about personal finance and investment advice, not B2B energy or insurance for Hausverwaltungen.

**Fix:**
1. Show the score with attribution and a date. For example: "4,9 von 5 aus 56 Bewertungen für Ben Siefkes auf ProvenExpert (Stand Oktober 2026)". Update it periodically, or use the official widget and update the Datenschutz to match.
2. Ask Ben to align the ProvenExpert profile title, introduction and address with his Domvesta role.
3. Start collecting reviews specific to Domvesta, for example on a Google Business Profile (see local.md).

### MEDIUM-3: The founders' expertise is collapsed by default and has no credentials

**Evidence**
- The founder cards (`index.astro:492-507`, data in `site.ts:58-80`) are `<details>` elements that are closed by default. Their summary shows first names only ("Joshua", "Ben").
- No qualification is given (e.g. an IHK expertise certificate under § 34d). There are no links to LinkedIn, bensiefkes.de or the Vermittlerregister.
- The § 34d registration appears only in the Impressum.

**Fix:**
- Show full names and a one-line bio with years in the field ("seit 2019 Versicherungsmakler, § 34d GewO") outside the toggle.
- Add any formal qualification the founders actually hold, plus one personal-profile link each.
- Keep the bullet details inside the toggle.

### MEDIUM-4: It is unclear whether Domvesta compares the market or places clients with fixed partners

**Evidence**
- "Kommunikation mit **Ihrem** Energieversorger" (`index.astro:318-319`) and "Aufnahme in die **bestehende** Rahmenvertragslösung" (`index.astro:202`) suggest a fixed partner solution.
- At the same time the page claims "Wir vergleichen Preise und Leistungen" (`index.astro:49`).
- The portal and the "KI-gestützter digitaler Schadenmanager" (`index.astro:440-441`) are anonymous. PRODUCT.md notes that real partners exist (Wirth Rechtsanwälte plus the insurer's Schadenmanager), but none are named on the page.
- A reader cannot tell what is being compared, or whose portal and Rahmenvertrag they would join.

**Fix:** add one transparent sentence per service line, e.g. "Wir vergleichen Angebote von [n] Versorgern / Versicherern", and "Das Portal stellt unser Energiepartner [Name] bereit." Name the Schadenmanager partner if the client approves.

### MEDIUM-5: The FAQ covers the process but not the search intent

**Evidence:** all five questions (`index.astro:187-208`) are about effort, cost, timing and onboarding. The page leaves out questions that property managers ask and that would show expertise:
- Does switching the energy contract or joining an insurance Rahmenvertrag need an Eigentümerbeschluss?
- How are existing Kündigungsfristen and Hauptfälligkeiten handled for each line?
- Which buildings and portfolio sizes does Domvesta take on?
- What is the service area?
- Makler vs. Vertreter: whose interests does Domvesta represent?
- How does a claim run, step by step?

**Fix:** add 4–6 answers of 40–80 words each, written or approved by the founders. The answers must be accurate. The WEG-law points in particular need to be checked by the founders.

### MEDIUM-6: Impressum hygiene issues that weaken trust

**Evidence**
- `ImpressumText.astro:54-58` links to the EU ODR platform (ec.europa.eu/consumers/odr). The platform was discontinued on 20 July 2025 under Regulation (EU) 2024/3228, so the link is stale.
- `ImpressumText.astro:27-31` says the § 34d details "beziehen sich auf Ben Siefkes", while `site.ts:46-47` presents both owners together as "Energie- und Versicherungsmakler".
- The Impressum has no Schlichtungsstellen for insurance intermediaries (Versicherungsombudsmann, PKV-Ombudsmann), which the VersVermV Erstinformation usually lists. It also does not state the broker status explicitly in the registration line.
- Ben's address differs in three places: Domvesta Impressum Hermann-Allmers-Weg 3 · bensiefkes.de Raiffeisenstraße 23 · ProvenExpert Damm 33.

**Fix:** remove the ODR paragraph. Have counsel confirm the status wording for the GbR or both owners, and whether to add the Schlichtungsstellen. Make sure the Vermittlerregister entry and all of Ben's profiles show the same address. This is not legal advice.

### LOW-1: The meta description repeats the title and has a capitalization error

**Evidence:** `index.astro:223`, 122 characters. It opens with the title's own phrase "Strom, Gas und Versicherungen für Hausverwaltungen" and has a capital letter in the middle of a list ("…, **F**ristgerechte Abrechnung."). It contains no differentiator, location or business type. metadata_template.py did not flag it as templated; this is an observation from manual review.

**Fix (proposal, 155 chars):** "Energie- und Versicherungsmakler aus Oldenburg für Hausverwaltungen: Strom, Gas und Gebäudeversicherungen bündeln, Unterlagen digital, ein Ansprechpartner." Adjust "Oldenburg" if the service area is wider. At minimum, lowercase "fristgerechte".

### LOW-2: Desktop and mobile copy variants stutter in plain-text extraction (not keyword stuffing)

**Evidence**
- Both variants are in the DOM. Crawlers that ignore CSS, as many AI crawlers do, read the H2 at `index.astro:270-286` as "Unterlagen suchen Hohe Preise rechtfertigen **Preise rechtfertigen** Anbietern hinterhertelefonieren **Hinterhertelefonieren**".
- Trafilatura extracted the benefit cards (`index.astro:300`) as run-on duplicates: "…digital finden.Verträge und Abrechnungen je Liegenschaft digital finden – statt…".
- The extra text is 19 words for mobile and 55 for desktop, about 2–6% of the page. Google renders CSS, so this is a readability problem for extractors, not a spam risk.

**Fix:** where the two variants are near-identical (benefits `text` vs `long`), use one text for both viewports. For the H2, keep a single text with soft hyphens, or mark the mobile variant `aria-hidden` and keep it out of the heading. At minimum, put a space between the adjacent spans in `index.astro:300`.

### LOW-3: Two phone numbers for one business

**Evidence:** the contact section and the mobile call button use **0176 45179132** (`site.ts:29`). The Impressum, the Datenschutz and WhatsApp use **+49 172 7856681** (`site.ts:31`, `site.ts:51`). A visitor checking the Impressum sees a different number from the one they were invited to call. See local.md for NAP.

**Fix:** decide on one main number and label the second ("WhatsApp / Ben direkt"), or use the same number everywhere.

### LOW-4: Testimonials are real but generic

**Evidence:**
- The BKM quote (`index.astro:177-184`) has no person's name.
- Neither quote names a concrete result, such as the number of delivery points bundled, a claim settled, or time saved.
- Neither quote mentions insurance, so the insurance line has no proof of experience on the page.
- There are no dates.

**Fix:** when the client next collects testimonials, ask for a named contact and one concrete fact, ideally one for each service line. Do not invent outcomes.

### INFO

- **AI-content assessment (QRG, September 2025):** no low-quality AI markers. The copy is specific in places (billing on 01.01. or within the year, the self-service task list), has a recognizable voice, is honest about the illustration, and contains no factual errors on the homepage. The weakness is low information gain, not generic AI phrasing. The same three promises (bundle, find documents digitally, we handle the communication) are repeated in the hero, section 02, 03, 04 and 05.
- **Freshness:** the page shows no visible date and declares no datePublished or dateModified. The `Last-Modified` header is 2026-10-29. render_page.py guessed `publication_date: 2021-01-01` from "Seit 2021", which is a false positive and harmless for a homepage. The page has no time-sensitive claims such as prices or tariffs.
- **Templated metadata:** site_risk low, templated_ratio 0.0, no shared CTAs.
- **Schema:** none on the page (0 JSON-LD blocks). See schema.md. An Organization or InsuranceAgency entity plus Person entries for the founders would support the entity statement in HIGH-2.
- **Existing decision:** `docs/seo_seitenstruktur.md` (12.10.2026) put off service pages until more content exists. The numbers in this audit support that trigger. The page has grown from about 730 to about 743 words, and neither service section has grown since.

---

## Priority order

1. HIGH-3: correct the Datenschutz hoster and ProvenExpert-seal statements (legal accuracy, quick).
2. HIGH-2: add the entity sentence (Makler, Oldenburg or service area, § 34d), one to two sentences.
3. MEDIUM-1 and LOW-1: add the subject to the H1/H2s, rewrite the meta description, fix the duplicate H3.
4. MEDIUM-2 and MEDIUM-3: show the ProvenExpert score and founder credentials on the page.
5. HIGH-1 and MEDIUM-5: get service-specific facts from the client, expand both sections and the FAQ, then build the two service pages once each reaches about 800 words of real content.
6. MEDIUM-4, MEDIUM-6, LOW-2 to LOW-4.

---

## Structured findings (audit-data.json, category "Content Quality")

```json
{
  "category": "Content Quality",
  "score": 47,
  "eeat": {"experience": 45, "expertise": 40, "authoritativeness": 35, "trustworthiness": 62, "composite": 46},
  "ai_citation_readiness": 38,
  "readability": {"flesch_de": 34, "wiener_sachtextformel": 13, "avg_sentence_words": 9.3, "score": 75},
  "word_count": {"main_desktop": 743, "main_mobile": 711, "raw_all_variants": 898, "strom_gas_section": 65, "versicherungen_section": 74},
  "metadata_template": {"site_risk": "low", "templated_ratio": 0.0, "shared_cta_phrases": {}},
  "findings": [
    {"id": "content-high-1", "severity": "High", "title": "Service lines too thin for target queries", "evidence": "Strom & Gas 65 words, Versicherungen 74 words; 0 mentions of WEG, Allgemeinstrom, Gewerbestrom, Wohngebäudeversicherung", "location": "src/pages/index.astro:313-444", "fix": "Expand each section by 150-250 words of founder-supplied facts; build /strom-gas-hausverwaltung/ and /versicherungen-hausverwaltung/ once each holds ~800 words of real content"},
    {"id": "content-high-2", "severity": "High", "title": "No entity statement (Makler, location, § 34d)", "evidence": "0 occurrences of Makler, Oldenburg, 34d on homepage", "location": "src/pages/index.astro:245, 488", "fix": "Add 1-2 sentences: Energie- und Versicherungsmakler aus Oldenburg für Hausverwaltungen; § 34d registration"},
    {"id": "content-high-3", "severity": "High", "title": "Datenschutz names wrong hoster and a non-existent ProvenExpert seal", "evidence": "Names OVH GmbH; site served by GitHub Pages (Server: GitHub.com, 185.199.108-111.153); ProvenExpert is a plain link", "location": "src/components/legal/DatenschutzText.astro:91-95, 458-470", "fix": "Correct processors (GitHub/Fastly), remove seal section, drop unused tool sections; legal review"},
    {"id": "content-medium-1", "severity": "Medium", "title": "Slogan headings lack topical terms; duplicate H3", "evidence": "H1 lacks Hausverwaltung; insurance H2 lacks Versicherung; 'Weniger Aufwand' in 3 headings; H3 'Unterlagen griffbereit' twice", "location": "src/pages/index.astro:238-240, 316, 420, 637, 41, 114", "fix": "Add subject to H1/H2s, move eyebrow into H1, rename energy row 01"},
    {"id": "content-medium-2", "severity": "Medium", "title": "ProvenExpert proof hidden and inconsistent", "evidence": "4.91/5 from 56 reviews not shown; profile now leads with 'Immobilienmakler', address Damm 33; reviews mostly B2C finance", "location": "src/pages/index.astro:514-530", "fix": "Show dated score with attribution; align profile; collect Domvesta-specific reviews"},
    {"id": "content-medium-3", "severity": "Medium", "title": "Founder expertise collapsed and without credentials", "evidence": "<details> closed by default, first names only, no qualifications or profile links", "location": "src/pages/index.astro:492-507; src/data/site.ts:58-80", "fix": "Show full names, one-line credential bios, profile links"},
    {"id": "content-medium-4", "severity": "Medium", "title": "Market breadth/partner model unclear", "evidence": "'Ihrem Energieversorger', 'bestehende Rahmenvertragslösung', unnamed portal and Schadenmanager vs. 'Wir vergleichen'", "location": "src/pages/index.astro:318-319, 202, 440-441, 49", "fix": "State number of compared providers and name the portal/Schadenmanager partners if approved"},
    {"id": "content-medium-5", "severity": "Medium", "title": "FAQ covers process, not search intent", "evidence": "5 process questions; nothing on Eigentümerbeschluss, Kündigungsfristen, service area, Makler status, claims", "location": "src/pages/index.astro:187-208", "fix": "Add 4-6 founder-verified answers of 40-80 words"},
    {"id": "content-medium-6", "severity": "Medium", "title": "Impressum hygiene", "evidence": "Stale ODR link (platform closed 20.07.2025); § 34d for Ben only while both listed as Versicherungsmakler; no Schlichtungsstellen; three addresses for Ben across web", "location": "src/components/legal/ImpressumText.astro:27-31, 54-62; src/data/site.ts:46-47", "fix": "Remove ODR paragraph; counsel review of status/Erstinformation; align addresses"},
    {"id": "content-low-1", "severity": "Low", "title": "Meta description echoes title, capitalization error", "evidence": "Opens with title phrase; 'Fristgerechte' capitalized mid-list", "location": "src/pages/index.astro:223", "fix": "Rewrite with business type and location (proposal in content.md)"},
    {"id": "content-low-2", "severity": "Low", "title": "d-only/m-only variants stutter in plain-text extraction", "evidence": "H2 reads 'Hohe Preise rechtfertigen Preise rechtfertigen ...'; benefit cards run together", "location": "src/pages/index.astro:270-286, 300", "fix": "Single variant where near-identical; keep mobile variant out of the H2; add separators"},
    {"id": "content-low-3", "severity": "Low", "title": "Two phone numbers", "evidence": "0176 45179132 (contact) vs +49 172 7856681 (Impressum/WhatsApp)", "location": "src/data/site.ts:29, 31, 51", "fix": "One main number, or label the second"},
    {"id": "content-low-4", "severity": "Low", "title": "Testimonials generic", "evidence": "BKM quote has no person name; no outcomes; no insurance mention; undated", "location": "src/pages/index.astro:168-185", "fix": "Ask for a named contact and one concrete fact per service line"}
  ]
}
```
