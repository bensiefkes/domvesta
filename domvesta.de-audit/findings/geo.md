# GEO / AI Search Readiness: https://domvesta.de/ (2026-10-30)

Scope: AI crawler access, llms.txt/RSL, passage citability, entity clarity, off-site brand signals, platform visibility.
Not covered here (separate agent): Lighthouse agentic browsing, WebMCP, Markdown delivery. Sitemap/robots content: see `findings/sitemap.md`.
Live ChatGPT/Perplexity answers were NOT queried (no DataForSEO MCP available); platform answers below are evidence-based predictions.

## GEO Readiness Score: 45 / 100

| Dimension | Weight | Score | Weighted | Main reason |
|---|---|---|---|---|
| Citability | 25% | 35 | 8.8 | FAQ answers 16-28 words, pronoun-only ("wir"), almost no concrete facts; services written as slogans |
| Structural Readability | 20% | 60 | 12.0 | Clean semantics (1 H1, H2/H3, details/summary, blockquote), but slogan headings, duplicated d-only/m-only text, struck-through H2 |
| Multi-Modal | 15% | 35 | 5.3 | 3 images with good alt text; no video, no table, no OG image |
| Authority & Brand | 20% | 25 | 5.0 | Named founders + 2 named client testimonials + ProvenExpert; but no schema, no own off-site entity, heavy name collision, NAP conflicts |
| Technical Accessibility | 20% | 72 | 14.4 | Static SSR HTML, every AI bot gets 200; no robots/sitemap/JSON-LD; entity facts sit on noindex pages |
| **Total** | | | **45.4** | |

## AI Crawler Access Status

No robots.txt (404) = no rules = everything allowed. Verified live with UA spoofing: every bot below received HTTP 200 and the identical 48,715-byte HTML (no CDN/WAF bot blocking on GitHub Pages/Fastly).

| Crawler | Governs | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search citations | Allowed (200) |
| ChatGPT-User | ChatGPT user-initiated fetches | Allowed (200) |
| GPTBot | OpenAI model training only | Allowed (200) |
| Claude-SearchBot | Claude search citations | Allowed (200) |
| Claude-User | Claude user-initiated fetches | Allowed (200) |
| ClaudeBot | Anthropic model training only | Allowed (200) |
| PerplexityBot / Perplexity-User | Perplexity index / user fetches | Allowed (200) |
| Googlebot | Google Search + AI Overviews/AI Mode inclusion | Allowed (200) |
| Google-Extended | Gemini/Vertex training + grounding (not AIO) | Allowed (no rule) |
| bingbot | Bing index -> Copilot, and a key source for ChatGPT Search | Allowed (200) |
| Applebot / Applebot-Extended | Siri/Spotlight / Apple Intelligence training | Allowed (200 / no rule) |
| CCBot, cohere-ai, meta-externalagent | Training corpora | Allowed (200) |

Rendering: `render_page.py --mode auto` -> `is_spa: false`, `mode_used: raw`. All copy, FAQ answers (inside `<details>`) and founder cards are in the raw HTML; no JS needed. Good.

Recommendation: when robots.txt is added (see sitemap.md), keep the default allow-all. For a brand-new name that collides with other entities, being in future training data (GPTBot, ClaudeBot, Google-Extended, CCBot) helps rather than hurts. No reason to block anything.

## llms.txt / RSL

- `/llms.txt`, `/llms-full.txt`, `/.well-known/llms.txt`: 404 (missing).
- RSL 1.0: no `/license.xml`, no robots `License:` directive (none).
- Rating: INFO / low priority. Google Search ignores llms.txt; there is no evidence that major answer engines rely on it. For a one-page site, it adds almost nothing beyond the HTML. Optional 10-minute add once the entity copy below exists (it should repeat the same definition sentence + NAP). RSL is not relevant for a broker site.

## Findings (severity ranked)

### 1. HIGH: The indexable page never says "Oldenburg" or "Makler"
Evidence: visible text of https://domvesta.de/ (938 words) contains `Oldenburg` 0x, `Makler`/`Versicherungsmakler`/`Energiemakler` 0x, no region, no address. Title: "Domvesta – Strom, Gas und Versicherungen für Hausverwaltungen"; H1: "Strom. Gas. Versicherung. Ein Ansprechpartner. Weniger Aufwand." The only place stating "Energie- und Versicherungsmakler, Hermann-Allmers-Weg 3, 26122 Oldenburg", §34d registration (D-G6CT-WLA1I-16) and IHK Oldenburg is /impressum/, which is `noindex, follow` (src/layouts/LegalPage.astro).
Impact: For "Versicherungsmakler für Hausverwaltungen Oldenburg" or "Energiemakler Hausverwaltung Oldenburg", the domvesta.de homepage has no lexical or entity match on either the category or the city. Answer engines retrieve passages that contain the query's entities; this page cannot be retrieved for the local query and cannot be cited even if retrieved. It is the single largest GEO blocker.
Fix (copy, needs client sign-off on region): add one visible definition passage near the top (hero subline or start of section 02), and a visible NAP line in the footer.
Example definition passage (about 60 words, self-contained, entity-first):
> Domvesta ist ein Energie- und Versicherungsmakler aus Oldenburg für Hausverwaltungen. Ben Siefkes und Joshua de Buhr bündeln die Strom-, Gas- und Gebäudeversicherungsverträge einer Verwaltung, vergleichen Preise und Leistungen, legen Verträge und Abrechnungen je Liegenschaft digital ab und übernehmen die Abstimmung mit Versorgern und Versicherern. Für die Hausverwaltung ist die Beratung kostenfrei.

Footer line: `Domvesta · Energie- und Versicherungsmakler für Hausverwaltungen · Hermann-Allmers-Weg 3, 26122 Oldenburg · Versicherungsvermittler nach § 34d Abs. 1 GewO (Ben Siefkes), Reg.-Nr. D-G6CT-WLA1I-16`.
Also put the category + city into the title, e.g. "Domvesta – Energie- & Versicherungsmakler für Hausverwaltungen in Oldenburg". Optional: drop `noindex` from /impressum/ (a legit trust page). The homepage fix is the one that matters.
Effort: 30 min + client approval.

### 2. HIGH: No structured entity data, while the name collides with other entities
Evidence: 0 JSON-LD blocks, 0 microdata, 0 OG tags (render_page `structured_data.block_count: 0`). No `sameAs` anywhere. Collision evidence (see Brand section): YouTube "domvesta" is dominated by a Moscow bridal salon, domvesta.com is a Bulgarian nursing home, domvesta.ru is the same Moscow salon, and Northdata's only "Domvesta" company is MB Domvesta in Biržai, Lithuania.
Impact: Machines have nothing explicit that says "this Domvesta = broker, Oldenburg, these founders, these profiles". For brand queries ("Domvesta Erfahrungen", "Wer steckt hinter Domvesta?"), LLMs without search fall back to parametric memory, where "DomVesta" mostly means the wedding salon.
Fix: add one JSON-LD graph in the index.astro `<head>`. Keep it consistent with the visible text; schema does not replace finding 1. Sketch:
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["InsuranceAgency", "ProfessionalService"],
      "@id": "https://domvesta.de/#org",
      "name": "Domvesta",
      "url": "https://domvesta.de/",
      "logo": "https://domvesta.de/logo.svg",
      "description": "Energie- und Versicherungsmakler für Hausverwaltungen in Oldenburg: Strom, Gas und Gebäudeversicherungen bündeln, vergleichen und digital verwalten.",
      "disambiguatingDescription": "Energie- und Versicherungsmakler für Hausverwaltungen aus Oldenburg (Niedersachsen)",
      "address": { "@type": "PostalAddress", "streetAddress": "Hermann-Allmers-Weg 3", "postalCode": "26122", "addressLocality": "Oldenburg", "addressRegion": "Niedersachsen", "addressCountry": "DE" },
      "areaServed": [{ "@type": "City", "name": "Oldenburg" }],
      "telephone": "+49 172 7856681",
      "email": "info@domvesta.de",
      "founder": [{ "@id": "https://domvesta.de/#ben-siefkes" }, { "@id": "https://domvesta.de/#joshua-de-buhr" }],
      "knowsAbout": ["Stromverträge für Hausverwaltungen", "Gasverträge", "Wohngebäudeversicherung", "Grundbesitzerhaftpflicht", "Rahmenverträge"],
      "sameAs": ["https://www.instagram.com/domvesta.de/"]
    },
    { "@type": "Person", "@id": "https://domvesta.de/#ben-siefkes", "name": "Ben Siefkes", "jobTitle": "Versicherungsmakler", "worksFor": { "@id": "https://domvesta.de/#org" },
      "sameAs": ["https://www.provenexpert.com/de-de/ben-siefkes-finanz-und-versicherungsmakler/", "https://www.linkedin.com/in/ben-siefkes-1380a3369/", "https://bensiefkes.de/"] },
    { "@type": "Person", "@id": "https://domvesta.de/#joshua-de-buhr", "name": "Joshua de Buhr", "jobTitle": "Energiemakler", "worksFor": { "@id": "https://domvesta.de/#org" } },
    { "@type": "WebPage", "@id": "https://domvesta.de/#webpage", "url": "https://domvesta.de/", "inLanguage": "de", "about": { "@id": "https://domvesta.de/#org" }, "dateModified": "2026-10-29" }
  ]
}
```
Before shipping, confirm areaServed (only Oldenburg, or Weser-Ems/Nordwest?), the primary phone (see finding 5) and the job titles with the client. Add GBP/LinkedIn company URLs to `sameAs` once they exist. Skip FAQPage schema for rich-result purposes: Google has limited FAQ rich results to government/health sites since 2023. It is harmless, but it is not a priority.
Effort: 45 min.

### 3. HIGH: Brand-name collision plus almost no off-site footprint for "Domvesta" itself
Evidence (searched 2026-10-30):
- YouTube search "domvesta": about 453 results. All of the top 10 belong to "Дом Весты Свадебный салон" (Moscow bridal salon), including a video titled "Welcome to Domvesta". There is no Domvesta Oldenburg channel. YouTube mentions have the strongest observed correlation with AI citations (about 0.74).
- domvesta.com: "Резиденция Веста", a nursing home in Plovdiv, Bulgaria (registered 2023-08-06). domvesta.ru: the Moscow bridal salon.
- Northdata: only "MB Domvesta", Biržai, Lithuania (LT registry 308175937). There is no German register entry, because the business runs as "Ben Siefkes & Joshua de Buhr" without a registered legal form.
- Wikipedia (de/en): 0 hits. Wikidata: 0 entities. Reddit: not verifiable (API blocked); presumed none for a brand this new (repo initial commit 2026-06-27).
- Wayback: no captures of domvesta.de. The domain is clean, with no prior-owner baggage.
- The only third-party page that co-mentions Domvesta + Hausverwaltungen + Oldenburg: Ben's ProvenExpert profile (4.91/5, 56 ratings, links to https://domvesta.de).
- Bing/DDG/Google SERPs could not be read reliably (bot walls; Bing returned scrambled results even for `site:domvesta.de`). Check manually in a browser and in Bing Webmaster Tools.
Impact: AI systems resolve brands via co-occurrence across many sources. Today the strongest "Domvesta" signal on the web is a Russian wedding salon. A German broker with one web page and one Instagram account will lose the brand-query disambiguation, and it has no third-party corroboration for non-brand local queries.
Fix (ongoing):
1. Always pair the name with its descriptor everywhere: "Domvesta – Energie- & Versicherungsmakler für Hausverwaltungen, Oldenburg" (site, Instagram bio, ProvenExpert, GBP, LinkedIn, email signature).
2. Create a Google Business Profile for Domvesta (service-area business, category Versicherungsmakler; secondary category for energy brokerage if available). Also add Bing Places, which is imported into the Bing/Copilot/ChatGPT local data path.
3. Create a LinkedIn company page "Domvesta" and link both founders to it.
4. Start a small YouTube channel "Domvesta Oldenburg" with 2-3 short explainers (e.g. "Rahmenvertrag Gebäudeversicherung für Hausverwaltungen erklärt", "Festpreis oder flexibler Stromtarif für WEGs"). This claims part of the YouTube "domvesta" results and is the highest-correlated off-site signal.
5. Ask the two testimonial clients for a mention/link (Northdata shows Oldenburg-registered "BKM Immobilienverwaltung GmbH" and "Kuhnert Immobilien e. K." / "Kuhnert Immobilienverwaltung und -betreuung GmbH"; confirm with the client which ones are meant). Also pursue local co-citations: IHK Oldenburg member directory, Oldenburg business directories, local Verwalter associations (e.g. regional VDIV chapter) if they accept partner listings.
6. Low priority/business risk: run a DPMA/EUIPO trademark check on "Domvesta" before investing heavily in the name.
Effort: 1-2 days spread over several weeks.

### 4. MEDIUM: Low passage citability (FAQ and service copy)
Evidence: per-passage review of the 5 FAQ answers and the service sections:

| Passage | Words | Direct answer first | Names entity (self-contained) | Concrete fact | Score /10 |
|---|---|---|---|---|---|
| FAQ "Wie viel Aufwand haben wir?" | 28 | partly | no ("uns", "wir") | none | 4 |
| FAQ "Welche Kosten entstehen?" | 20 | yes | no | yes: free for client, commission from provider | 7 (best on page) |
| FAQ "Müssen alle Verträge gleichzeitig wechseln?" | 16 | yes ("Nein.") | no | none (no typical terms/notice periods) | 5 |
| FAQ "Können neue Liegenschaften dazukommen?" | 19 | yes ("Ja.") | no | "Rahmenvertragslösung" undefined | 4 |
| FAQ "Wer betreut uns nach dem Abschluss?" | 25 | yes | no | none | 5 |
| Section 02 intro "Wir bündeln Ihre Strom-, Gas- und Versicherungsverträge ..." | 25 | yes | no | none | 5 |
| Section 03 Strom & Gas (portal + task list) | fragments | no | no | task list only | 3 |
| Section 04 Versicherungen | fragments | no | no | "KI-gestützter Schadenmanager" | 3 |
| Section 05 "Gut entscheiden" | fragments | no | no | Festpreis vs. flexibel named, not explained | 3 |

Other observations:
- Pronoun-only answers: extracted alone, "Für unsere Beratung entstehen Ihnen keine Kosten" does not say whose. Every key answer should name Domvesta once.
- The most specific facts are hidden in collapsed founder cards (Wohngebäude- und Grundbesitzerhaftpflicht, Gewerbeversicherungen, Photovoltaik/Wärmepumpe, "seit 2019/2021"), not in the service sections.
- No numbers: no service region, client count, portfolio size handled, typical contract terms, response time, or insurer/supplier count.
- Ambiguity risk: section 03 shows an "Lieferstellenportal (Illustrative Ansicht)". An AI could state "Domvesta betreibt ein Kundenportal". Clarify whose portal it is (the supplier's?) in one sentence.
- trafilatura (the boilerplate stripper that many pipelines use) extracted only 3,165 chars and dropped every heading, all FAQ questions and both testimonials. Passage-level extractors see answers without their questions.
Fix: expand each FAQ answer to about 40-80 words, opening with a direct answer sentence that names Domvesta, followed by one concrete detail. Add 4-6 questions that mirror real AI queries (claims below need client confirmation):
- "Für wen arbeitet Domvesta?" (WEG- und Mietverwaltungen, Region)
- "In welcher Region ist Domvesta tätig?"
- "Welche Versicherungen vermittelt Domvesta für Hausverwaltungen?" (Wohngebäude, Grundbesitzerhaftpflicht, ...)
- "Was ist ein Rahmenvertrag für Gebäudeversicherungen und wann lohnt er sich?" (generic, highly citable)
- "Festpreis oder flexibler Stromtarif: was passt für eine WEG?"
- "Ist Domvesta als Versicherungsvermittler registriert?" (§34d Abs. 1 GewO, Reg.-Nr., IHK Oldenburg)
Do not claim "unabhängiger Makler" unless legally accurate: the Impressum says "Versicherungsvermittler mit Erlaubnis nach § 34d Abs. 1 GewO", which covers both Makler and Vertreter. Google says content need not be chunked for AI. Write naturally; the goal is complete, entity-named answers, not word-count targets.
Effort: 2-3 h including client review.

### 5. MEDIUM: Entity/NAP inconsistencies across sources
Evidence:
- Address: Impressum "Hermann-Allmers-Weg 3, 26122 Oldenburg" vs ProvenExpert (Ben, links to Domvesta) "Damm 33, 26135 Oldenburg".
- Phone: homepage "Lieber telefonieren? 0176 45179132" vs Impressum and ProvenExpert "+49 172 7856681" (also the WhatsApp number).
- Role: ProvenExpert title "Finanz- und Versicherungsmakler", but the profile text says "Als Immobilienmakler in Oldenburg ..." and lists "Immobilienverkauf". bensiefkes.de positions him as "unabhängiger Berater für Finanzen und Versicherungen". Calendly slug: "finanzen-bensiefkes".
Impact: Conflicting address, phone and role data across the few sources that exist weakens the knowledge-graph match and local-pack eligibility, which feeds Google AIO and Copilot local answers.
Fix: decide one public address and one primary phone for Domvesta; use them on the homepage, in the Impressum, schema, GBP and ProvenExpert. On ProvenExpert, either update the address or clearly separate the Domvesta offer. Long term, consider a separate ProvenExpert profile for Domvesta so reviews accrue to the brand, not only to Ben.
Effort: 1 h (client decisions + profile edits).

### 6. MEDIUM: Slogan headings and duplicated text reduce machine readability
Evidence: H2s are two-part slogans with no topic/entity words ("Gut entscheiden. Klar begründen.", "Persönlich da. Langfristig an Ihrer Seite."). Only the FAQ uses question headings. The H2 at index.astro:270 is built from `<s>` struck items with both `.d-only` and `.m-only` variants in the DOM, so it reads as "Schluss mit: Unterlagen suchen Hohe Preise rechtfertigen Preise rechtfertigen Anbietern hinterhertelefonieren Hinter­her­telefonieren". Benefit cards emit both the short and long text, so the same sentence appears twice ("Verträge und Abrechnungen je Liegenschaft digital finden." + long version). Section counters ("03 / 10 · Strom & Gas") add noise.
Fix: keep the visual slogans, but make each H2 (or a visible kicker inside it) descriptive, e.g. "Strom und Gas für Hausverwaltungen: digital geordnet" or "Gebäudeversicherung für Hausverwaltungen: passender Schutz". Where the d/m variants are pure length variants, consider one text with CSS clamping instead of two DOM copies. Mark counters `aria-hidden` (already done for some). Do not use hidden sr-only text to stuff keywords.
Effort: 1 h.

### 7. LOW: No date or freshness signal; extractors misdate the page
Evidence: render_page/htmldate reports `publication_date: 2021-01-01`, derived from the founder card "Seit 2021 in der Energiebranche". There is no dateModified, `<time>` or visible "Stand".
Fix: `dateModified` in the WebPage JSON-LD (finding 2). Optionally add a small "Stand: Oktober 2026" near the FAQ. Testimonials carry no date either.
Effort: 5 min.

### 8. LOW: No sitemap/robots.txt, no Bing Webmaster/IndexNow
Evidence: both 404 (details and ready-to-ship files in findings/sitemap.md).
GEO angle: ChatGPT Search and Copilot depend heavily on Bing's index. Verify domvesta.de in Bing Webmaster Tools (it can import from GSC), submit the sitemap, and ping IndexNow on content changes. A brand-new single-page site benefits from explicit discovery.
Effort: 20 min.

### 9. LOW: No Open Graph / social preview
Evidence: 0 `og:` tags, no share image. This does not affect citation, but links shared in ChatGPT/WhatsApp/LinkedIn render without title/image, which weakens brand recognition. (Likely also reported by the on-page agent.)
Effort: 15 min.

### 10. INFO: llms.txt missing, RSL absent
See the section above. Optional and ignored by Google. Do it last, if at all.

## Brand Mention Analysis

| Platform | Domvesta (Oldenburg) presence | Collision / notes |
|---|---|---|
| YouTube | None found | Top 10 for "domvesta" = Moscow bridal salon "Дом Весты / DomVesta" (about 453 results) |
| Reddit | Not verifiable (API blocked); presumed none | n/a |
| Wikipedia / Wikidata | None (0 hits de/en; 0 Wikidata entities) | Not notable enough yet; do not create an article |
| LinkedIn | Ben Siefkes personal profile (linked from ProvenExpert); no Domvesta company page verified | Create a company page |
| Instagram | @domvesta.de (linked from site; bio not fetchable) | Add descriptor + city to the bio |
| ProvenExpert | Ben Siefkes profile, 4.91/5 (56 ratings), names Ben as Domvesta founder, links domvesta.de | Address and role conflict (finding 5) |
| Company registers | None in Germany | Northdata: MB Domvesta, Biržai (LT) |
| Other domains | n/a | domvesta.com = Bulgarian nursing home; domvesta.ru = Moscow bridal salon |

## Platform-specific outlook

Query tested conceptually: "Versicherungsmakler für Hausverwaltungen Oldenburg" (and "Energiemakler Hausverwaltung Oldenburg", "Domvesta Erfahrungen").

| Platform | Score /100 | Prediction |
|---|---|---|
| Google AI Overviews / AI Mode | 30 | Local query: AIO leans on the local pack/GBP and pages that mention city + category. Domvesta has neither on the indexable page, and no GBP was verified. Not cited today. After findings 1+2+GBP: realistic candidate, because few competitors target "Hausverwaltungen" specifically. |
| ChatGPT Search | 22 | Retrieval via OAI-SearchBot + Bing. No page matches "Oldenburg" + "Makler"; the brand query risks wedding-salon confusion from parametric memory. Likely answer: directories (gelbeseiten, 11880, makler.de) and established Oldenburg brokers. The only possible Domvesta path today is the ProvenExpert page (attributed to Ben, with the Damm 33 address). |
| Perplexity | 25 | Strongly passage/keyword-driven retrieval; it would need explicit "Versicherungsmakler ... Oldenburg ... Hausverwaltungen" text. Currently absent. The definition passage + FAQ rewrite pays off fastest here. |
| Bing Copilot | 22 | Bing index + Bing Places. No sitemap, no Bing Webmaster verification known, no Places listing known. |

## Top 5 highest-impact changes

| # | Change | Findings | Impact | Effort |
|---|---|---|---|---|
| 1 | Add the entity definition passage (Domvesta = Energie- & Versicherungsmakler, Oldenburg, Hausverwaltungen, founders), a visible footer NAP with the §34d registration, and city + category in the title | 1 | Very high | 30 min + client OK |
| 2 | Add a JSON-LD graph (InsuranceAgency + 2 Person + WebPage, sameAs, address, areaServed, dateModified) | 2, 7 | High | 45 min |
| 3 | Rewrite the 5 FAQ answers (entity-named, about 40-80 words, one concrete fact each) and add 4-6 query-shaped questions (region, insurance types, Rahmenvertrag explained, registration) | 4 | High | 2-3 h |
| 4 | Fix NAP/role conflicts (address, phone, ProvenExpert text); create GBP + Bing Places + LinkedIn company page with an identical descriptor; verify in Bing Webmaster Tools | 3, 5, 8 | High (local AIO/Copilot) | 0.5-1 day |
| 5 | Claim the brand off-site: YouTube channel with 2-3 short explainers, testimonial-client mentions/links, local directories/associations | 3 | Medium-high, compounding | 1-2 days over weeks |

Next tier: descriptive H2s and de-duplicated d/m text (finding 6, 1 h), OG tags (15 min), llms.txt (optional, 10 min).

## Structured findings (for audit-data.json, category "AI Search Readiness")

```json
{
  "category": "AI Search Readiness",
  "score": 45,
  "subscores": { "citability": 35, "structural_readability": 60, "multimodal": 35, "authority_brand": 25, "technical_accessibility": 72 },
  "platform_scores": { "google_aio": 30, "chatgpt": 22, "perplexity": 25, "bing_copilot": 22 },
  "crawler_access": { "robots_txt": "missing (404) - all allowed", "blocked": [], "ua_test": "14 bot UAs all HTTP 200, identical HTML", "rendering": "static SSR, no JS required" },
  "llms_txt": "missing (optional, ignored by Google)",
  "rsl": "absent (not needed)",
  "findings": [
    { "id": "geo-entity-location", "severity": "high", "title": "Indexable page never mentions Oldenburg or Makler; entity facts only on noindex Impressum", "evidence": "Visible text: 'Oldenburg' 0x, 'Makler' 0x; Impressum (noindex) holds address, §34d reg D-G6CT-WLA1I-16, IHK Oldenburg", "fix": "Definition passage + footer NAP + title with category/city", "effort": "30m" },
    { "id": "geo-no-schema", "severity": "high", "title": "No JSON-LD / sameAs while brand name collides", "evidence": "0 structured data blocks, 0 og tags", "fix": "InsuranceAgency + Person + WebPage graph with sameAs, areaServed, dateModified", "effort": "45m" },
    { "id": "geo-brand-collision", "severity": "high", "title": "Brand name 'Domvesta' dominated by other entities; minimal own footprint", "evidence": "YouTube top10 = Moscow bridal salon 'DomVesta'; domvesta.com = Bulgarian nursing home; domvesta.ru = bridal salon; Northdata only MB Domvesta (LT); 0 Wikipedia/Wikidata", "fix": "Consistent descriptor, GBP, LinkedIn page, YouTube explainers, client/local co-citations, trademark check", "effort": "1-2d ongoing" },
    { "id": "geo-citability", "severity": "medium", "title": "FAQ answers short, pronoun-only, few facts; services as slogans", "evidence": "FAQ answers 16-28 words, none name Domvesta; trafilatura extracted 3,165 chars and dropped headings/questions", "fix": "Entity-named 40-80 word answers + 4-6 query-shaped FAQs", "effort": "2-3h" },
    { "id": "geo-nap-conflict", "severity": "medium", "title": "Address/phone/role conflicts across site and ProvenExpert", "evidence": "Hermann-Allmers-Weg 3, 26122 vs Damm 33, 26135; 0176 45179132 vs +49 172 7856681; ProvenExpert text 'Immobilienmakler'", "fix": "Pick one NAP + role, align all profiles", "effort": "1h" },
    { "id": "geo-headings", "severity": "medium", "title": "Slogan H2s, struck-through H2 with duplicated variants, d-only/m-only duplicate sentences", "evidence": "index.astro:270 chores H2; benefits emit text+long", "fix": "Descriptive H2/kicker, single text with CSS clamping", "effort": "1h" },
    { "id": "geo-freshness", "severity": "low", "title": "No dateModified; extractors misdate page as 2021-01-01", "evidence": "render_page publication_date 2021-01-01 from 'Seit 2021'", "fix": "WebPage.dateModified", "effort": "5m" },
    { "id": "geo-bing-discovery", "severity": "low", "title": "No sitemap/robots, no Bing Webmaster/IndexNow", "evidence": "404s; see sitemap.md", "fix": "Ship sitemap/robots, verify BWT, IndexNow", "effort": "20m" },
    { "id": "geo-og", "severity": "low", "title": "No Open Graph tags", "evidence": "0 og: tags", "fix": "og:title/description/image", "effort": "15m" },
    { "id": "geo-llms-txt", "severity": "info", "title": "llms.txt missing (optional)", "evidence": "404", "fix": "Optional; ignored by Google", "effort": "10m" }
  ]
}
```

## Method / evidence sources
- `claude-seo run render_page.py https://domvesta.de/ --mode auto --json` (raw mode, is_spa false, 0 structured data, publication_date 2021-01-01, extracted_text 3,165 chars).
- curl status checks for robots/llms/sitemap/license; 14 crawler UAs against /.
- Source: src/pages/index.astro (FAQ data lines 187-209, head 213-225, chores H2 270-284), src/data/site.ts, live /impressum/.
- Off-site: YouTube results HTML, Wikipedia/Wikidata APIs, Northdata search, domvesta.com/.ru fetch + whois, ProvenExpert profile (JSON-LD + text), bensiefkes.de, Wayback availability API. Bing/DDG/Mojeek/Google/Brave were bot-walled or returned scrambled results (inconclusive; recheck manually). Common Crawl index timed out (inconclusive).
