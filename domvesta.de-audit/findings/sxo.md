# SXO Analysis: domvesta.de (Homepage)

- **Date:** 2026-10-30
- **Target:** https://domvesta.de/ (rendered with `render_page.py --mode always`, Playwright Chromium, HTTP 200, not an SPA)
- **Scope:** Page type vs. SERP intent, personas, page/structure recommendations. Content/E-E-A-T, technical, schema and local are covered by other agents and are only cross-referenced here.
- **Method:** SERP-backwards analysis. 14 search probes (German queries) were run. 16 ranking competitor pages were rendered and parsed for title, headings, word count, JSON-LD types, internal-link architecture and FAQ questions. Competitor FAQPage questions stand in for PAA, which the search tool cannot see.

---

## SXO Gap Score: 38 / 100

This score is separate from the SEO Health Score. It measures how well the homepage matches what the SERPs for its target queries reward.

## Primary finding (lead): structural page-type mismatch, severity HIGH

The homepage is a well-made **brand landing page** (one-pager with hero, a single value proposition, anchor-only navigation, a Calendly CTA repeated 5x, testimonials and FAQ). It tries to rank for **two service lines whose SERPs do not overlap at all**:

- **Energy SERPs** ("Energiemakler Hausverwaltung", "Strom und Gas für Hausverwaltungen") are won by single-topic energy-broker service pages: energiehelden24.nrw, ready4energy.de/hausverwaltung, ennovex.de.
- **Insurance SERPs** ("Versicherungsmakler Hausverwaltung", "Wohngebäudeversicherung WEG Rahmenvertrag") are won by insurance-broker service pages and insurance guides: transparent-beraten.de, verwalterschutz.de, ancora-gmbh.de, kloeber-vm.de, immoassec.de, versicherungsmakler.ac.
- **No domain appeared in both clusters.** Every one of the 16 winning URLs analyzed covers one topic. Each runs 870-3,990 words of main content, and 11 of 16 carry Service/ProfessionalService/InsuranceAgency and/or FAQPage schema.
- The two strongest specialists win with hub-and-spoke architectures. energiehelden24.nrw has 57 internal paths: 16 city pages, 7 case studies, and Ratgeber articles such as `/ratgeber-allgemeinstrom-wer-zahlt` and `/ratgeber-stromvertrag-weg-wer-entscheidet`. verwalterschutz.de has 51: one page per policy type, risk checks, and `/wissen/rahmenvertrag-hausverwalter/`. domvesta.de has 3 URLs (/, /impressum, /datenschutz).

**Verdict:** The combined homepage can realistically win only the brand query ("Domvesta") and referral/direct traffic. It cannot compete for any non-brand query. That needs at least two dedicated service landing pages (energy, building insurance), plus local signals and a small Ratgeber cluster for the informational SERPs. Keep the homepage as the brand and conversion hub that routes visitors to those pages.

---

## Findings with severity

| # | Severity | Finding | Evidence |
|---|---|---|---|
| F1 | HIGH | **One URL for two disjoint SERP clusters** dilutes topical focus. The title targets three head terms at once (Strom, Gas, Versicherungen). | No ranking domain appeared in both the energy and insurance SERPs. All 16 winners are single-topic URLs. |
| F2 | CRITICAL (for local queries) | **"Oldenburg" does not appear anywhere on the homepage.** There is no address and no service area. The address, §34d registration and IHK Oldenburg appear only on /impressum. | grep of the rendered DOM: "Oldenburg" = 0. The "Versicherungsmakler Oldenburg" SERP is local directories (dasoertliche, kennstdueinen, cylex, 11880, werkenntdenbesten) plus local broker pages (impuls.com/oldenburg: H1 "Versicherungsmakler in Oldenburg", 16 mentions of Oldenburg). |
| F3 | HIGH | **The searcher's vocabulary is missing.** "Makler", "Energiemakler", "Versicherungsmakler", "WEG", "Mietverwaltung", "Allgemeinstrom", "Haftpflicht" = 0 visible occurrences. "Wohngebäude" and "Grundbesitzerhaftpflicht" appear once each, inside Ben's collapsed `<details>` profile. "Gebäudeversicherungen" appears once. | Every winner puts the role noun in title and H1, e.g. "Energiemakler für Hausverwaltungen", "Versicherungen für Hausverwalter, WEG-Verwalter…", "Gebäudekonzepte für Hausverwaltungen & WEGs". All Domvesta H2s are slogans ("Passender Schutz. Weniger Aufwand."). |
| F4 | HIGH | **Intent split on "Versicherung(smakler) Hausverwaltung".** The SERP is dominated by the Verwalter's *own* Pflichtversicherung (VSH/Vermögensschadenhaftpflicht under §34c GewO, Vertrauensschaden, Cyber). Domvesta sells *Objektversicherungen* (Wohngebäude, GBH, Rahmenvertrag), and the homepage never makes clear which one it means. | FAQ clusters from transparent-beraten.de ("Ist eine Betriebshaftpflicht für Hausverwaltungen Pflicht?", "Wie hoch muss die VSH sein?") and versicherungsmakler.ac ("Welche Versicherung ist für Wohnimmobilienverwalter Pflicht?"). allianz.de/business/hausverwalter-versicherung ranks. verwalterschutz.de splits the topic into "Zwei Schutz-Welten". |
| F5 | HIGH | **No structured data at all** (0 JSON-LD blocks, no OpenGraph). | The specialist winners use ProfessionalService/InsuranceAgency + Service + FAQPage + Person + BreadcrumbList (energiehelden24, ready4energy, ennovex, vm_ac, verwalterschutz, ancora). See schema.md. |
| F6 | MEDIUM | **Each service line is thin.** The Versicherungen section has 83 words. Strom & Gas has 118 words, of which about 60% are mock portal UI labels. The homepage has 762 words in total (about 450 in extracted main content). | Winning single-topic pages have 870-3,990 main-content words. ready4energy has 1,016, energiehelden24 home 2,030, ancora 1,253, transparent-beraten 3,988. |
| F7 | MEDIUM | **No proof in numbers.** There are no counts of units, Lieferstellen or Verwaltungen served, no savings examples and no case studies. | energiehelden24 has an H2 "Nachweisbare Ergebnisse, keine Versprechen", 19 €-figures and 7 case studies. ennovex has "Zahlen, die wir im Gespräch belegen können". The question "Wie viel kann ich sparen?" recurs. |
| F8 | MEDIUM | **The only conversion path is high-commitment** (Calendly call, plus WhatsApp/phone/mail). There is no low-friction "send us your contracts" option. | Competitor CTAs: "Energieverträge unverbindlich prüfen lassen" (form), "Bündel-Angebot in 48 Stunden — kostenfrei", `/ersparnisrechner/`, `/risiko-checks/` (8 checks), "Was benötigen Sie für eine erste Prüfung?". |
| F9 | MEDIUM | **The Beirat/Eigentümer stakeholder is not addressed.** Questions about Beschluss, Provision and independence go unanswered. This persona is the most likely to land on the homepage via a brand search once a Verwalter proposes Domvesta. | Recurring questions: "Braucht der Wechsel des Stromlieferanten einen Beschluss der Eigentümerversammlung?", "Darf der Verwalter die Gebäudeversicherung ohne Beschluss wechseln?", "Darf ein Hausverwalter Provisionen für Versicherungen behalten?", "Wie kommuniziere ich das gegenüber den Eigentümern?". The finanztip forum complains about a hidden Servicepauschale (>20%) in Gas-Rahmenverträgen. The homepage has only one line: "Nachvollziehbar entscheiden – auch in der Eigentümerversammlung." |
| F10 | LOW | **Trust and brand signals point elsewhere.** The ProvenExpert link goes to "Ben Siefkes Finanz- und Versicherungsmakler" (private finance reviews, not B2B Verwaltung). The Calendly slug is `finanzen-bensiefkes`. The homepage phone (0176 45179132) differs from the Impressum phone (+49 172 7856681). | Rendered links. NAP consistency belongs to the local agent. |
| F11 | LOW | **Heading semantics.** The desktop and mobile copy variants are concatenated in the DOM. For example, the H2 reads "Schluss mit:Unterlagen suchenHohe Preise rechtfertigenPreise rechtfertigenAnbietern hinterhertelefonierenHinter­her­telefonieren". No heading matches a query. | parse_html output. |
| F12 | INFO | **No brand footprint** in the search index used: "domvesta" returned zero matching results. The homepage type is ALIGNED for the brand query, but there is no visibility yet. | The index may lag; the technical agent should verify Google indexation/GSC. |

---

## Query → page-type map

The consensus figure is the share of *relevant* top results of that type, from WebSearch (US-located index, German queries). Results that were noise (job ads, unrelated "WEG Industries", spam) were excluded from the percentages.

| Query | Observed winners (examples) | Dominant page type (consensus) | Homepage fit | Mismatch | Asset needed |
|---|---|---|---|---|---|
| Energiemakler Hausverwaltung | energiehelden24.nrw (home + subpages), ready4energy.de/hausverwaltung, ennovex.de, wendorf-beratung.de, vervea.de, EnerSales (ProvenExpert), sellwerk profiles | **Service Page** from specialist energy brokers (~60%); directories/profiles (~25%) | The word "Energiemakler" never appears; energy content is about 50 real words | **HIGH** | Dedicated energy service page |
| Strom Gas Hausverwaltung / Strom und Gas für Hausverwaltungen | Raw query: forums (finanzfrage, gutefrage, hausbau-forum), spam. Refined: ready4energy, energiehelden24 `/strom-und-gas-fuer-hausverwaltungen`, enfi (VDIV partner), SWM "Strom für die Immobilienwirtschaft", VDIV "8 Tipps für den Energieeinkauf" | Mixed. The short-tail query is informational/forum (~70%); the "für Hausverwaltungen" variant is **Service Page** (~55%) plus utility B2B pages | Title matches literally, but the page lacks depth and schema | **MEDIUM-HIGH** | Same energy service page |
| Allgemeinstrom WEG | finanztip forum, hausbau-forum, Stadtwerke Karlsruhe price sheet, verivox news, buhl Vermieter-Web, kanzlei/gevestor articles | **Blog/Informational** (~80%); no service pages | The term is absent. A landing page cannot win a how-to keyword (taxonomy: CRITICAL) | **CRITICAL** (for this query) | Ratgeber article linked to the energy page |
| Versicherungsmakler Hausverwaltung | versicherungsmakler.ac (Aachen local service page), transparent-beraten guide, allianz.de Hausverwalter-Versicherung, versicherungsbote article, verwalterschutz, immoassec, hausverwaltung-versicherungen.de, zettl, VEMA PDFs, job ads | **Service Page** (~50%) + Hybrid guide (~30%). The intent is split: the Verwalter's own VSH dominates | No "Makler" on the page; insurance section is 83 words; the VSH intent is not covered | **HIGH** | Dedicated insurance service page with explicit scoping ("Objektversicherungen für die verwalteten Gebäude") |
| Wohngebäudeversicherung WEG Rahmenvertrag / Gebäudeversicherung Hausverwaltung | transparent-beraten (2 guides with comparison), Haufe articles, court rulings, insurer PDFs (Domcura, Mannheimer, SV Sachsen, VEMA, Pantaenius), VDIV partner Domcura. Commercial variant: ancora, kloeber, hausverwaltung-versicherungen.de/rahmenvertrag, immoassec | **Hybrid** (service + education, ~60% informational) | "Rahmenverträge für Gebäudeversicherungen" appears in a single sentence; no explanation of when a Rahmenvertrag pays off, Elementar, Unterversicherung or Neuwert | **HIGH** | Insurance service page with a Rahmenvertrag explainer + FAQ (Hybrid format) |
| Versicherungsmakler Oldenburg | impuls.com/oldenburg, Schuler/Schnitger (local brokers, VEMA Erstinformation), dasoertliche, kennstdueinen, cylex, werkenntdenbesten, 11880, wirtschaftsforum portrait | **Local** (directories ~55% + local broker pages). A Local Pack is expected on Google but could not be observed | "Oldenburg" = 0; no address, no LocalBusiness schema. The query is also B2C-skewed (Privatkunden) | **CRITICAL** (fit low; do not chase the generic term) | GBP + local signals on the homepage. Target "Hausverwaltung" + region variants instead |
| Energiemakler Oldenburg | Only Energieberater directories (jacasa, energie-fachberater, cylex, cosuno); EWE Energieberatung. **No specialist Energiemakler found** | Local directory (adjacent intent) | No local signal | **HIGH**, but low competition (an **opportunity**) | Regional page or local block: "Energie- & Versicherungsmakler für Hausverwaltungen in Oldenburg & Weser-Ems" |
| Domvesta (brand) | No results in the index | Brand homepage expected | Correct type | **ALIGNED** (no footprint yet) | Indexation check (technical) |

**Regional gap:** Probes for Hausverwaltung-specialist brokers in Oldenburg, Bremen and Niedersachsen found none. The comparable specialists are regional elsewhere: energiehelden24 (NRW, 16 city pages) and versicherungsmakler.ac (Aachen). A "Weser-Ems" positioning is an open niche.

---

## User stories (SERP-derived)

1. **Inhaber einer kleinen WEG-Verwaltung (consideration):** As the owner of a small WEG-Verwaltung, I want to know whether bundling and Rahmenverträge pay off for my portfolio size, because I don't want to waste an Erstgespräch. I'm blocked by an **information gap** about minimum size.
   *Signals: "Lohnt sich das auch für eine kleine Gemeinschaft?" (energiehelden24), "Ab wie vielen Liegenschaften lohnt sich eine Bündelausschreibung?" (ready4energy), Rahmenvertrag claims "ab etwa 80–100 Wohneinheiten" vs. "ab 3 Wohneinheiten" (extended insurance SERP), "Ab wie vielen Lieferstellen ist ein Vattenfall Bündelvertrag möglich?"*
2. **Objektbetreuer in einer größeren Verwaltung (consideration):** As an Objektbetreuer, I want to know exactly which data and documents a switch requires, because I am the one who will compile them. I'm blocked by **technical/process confusion**.
   *Signals: "Wie aufwendig ist die Vorbereitung für mich?" (ready4energy), "Was benötigen Sie für eine erste Prüfung?" (ancora), "Zuerst werden alle Lieferstellen mit Zählernummern, Verbräuchen und Laufzeiten erfasst" (energy broker SERP), Ratgeber topics "Lieferstellenmanagement", "Stichtagsabrechnung 31.12".*
3. **Verwaltungsbeirat (awareness → consideration, skeptical):** As a Beirat, I want to check that the Verwalter's proposal is in the owners' interest and legally sound, because I answer to the other owners. I'm blocked by a **trust gap** (Provision, Beschluss, hidden fees).
   *Signals: "Braucht der Wechsel des Stromlieferanten einen Beschluss der Eigentümerversammlung?", "Darf ein Hausverwalter Provisionen für Versicherungen behalten?", "Wie kommuniziere ich das gegenüber den Eigentümern?", the finanztip forum post on a Servicepauschale (>20% markup) in Gas-Rahmenverträgen, and the finanzfrage thread "Gehört zu den Aufgaben des Verwalters preisbewusst Strom- u. Gasanbieter auszuwählen".*
4. **Geschäftsführer comparing brokers (decision):** As a Geschäftsführer, I want evidence of savings and service quality before switching brokers, because a bad switch lands on me in the ETV. I'm blocked by **comparison fatigue / trust**.
   *Signals: "Nachweisbare Ergebnisse, keine Versprechen" + case studies (energiehelden24), "Wie viel kann ich sparen?", "Was unterscheidet X von einem Vergleichsportal?" (ennovex), "Bündel-Angebot in 48 Stunden — kostenfrei" (ready4energy).*
5. **Verwalter in Weser-Ems (decision, local):** As a Verwalter in the Oldenburg region, I want a broker I can meet in person, because "Persönlich da" is only credible if they are nearby. I'm blocked because **the page never says where Domvesta is**.
   *Signals: "Versicherungsmakler Oldenburg" SERP = local directories + city pages; competitor FAQs "Sind Sie für Termine in Essen erreichbar?", "Ist eine Beratung nur in Aachen möglich?"*

The stories span awareness, consideration and decision.

---

## Gap analysis (SXO Gap Score detail)

| Dimension | Score | Evidence |
|---|---|---|
| Page Type | 6/15 | A combined landing page vs. SERPs that reward single-topic Service/Hybrid pages (and Local for city queries). The audience ("Für Hausverwaltungen") is correct, but the granularity is wrong. |
| Content Depth | 4/15 | 762 words total. Insurance has 83 words, energy about 50 real words beyond the UI mockup. Missing: WEG vs. Mietverwaltung, Allgemeinstrom/Heizgas/Wärmepumpenstrom, Festpreis vs. Spot explained, Elementar, Unterversicherung/gleitender Neuwert, Beschluss, minimum size. |
| UX Signals | 11/15 | Strong: hero value proposition and CTA above the fold on desktop and mobile; WhatsApp/phone in the mobile header; process (3 steps); FAQ accordion; testimonials; numbered anchor nav. Weak: slogan headings are not scannable for intent; one CTA type; on mobile the decorative orb takes about a full viewport after the CTA. |
| Schema | 0/15 | No JSON-LD and no OG tags. |
| Media | 6/15 | Portal mockup (good: it shows the product, but it is labelled "Illustrative Ansicht"), team photo, 2 testimonial photos. No real screenshots (portal, KI-Schadenmanager), no video, no charts. |
| Authority | 6/15 | 2 named Verwaltung testimonials (Kuhnert Immobilien, BKM) and named experts with years in the industry. Missing on page: §34d/register, IHK, location, case numbers, partner insurers/suppliers, association membership (e.g. VDIV partner, which competitors such as Domcura and enfi use). ProvenExpert points to private-finance reviews. |
| Freshness | 5/10 | Last-Modified 2026-10-29, but there is no visible date, news or Ratgeber. htmldate falls back to 2021-01-01. Competitors publish market news (e.g. "Netzentgelte 2027", "Gaspreise 2027 Prognose"). |
| **Total** | **38/100** | |

---

## Personas and scores

The orchestrator requested three personas (P1-P3). P4 is added because the insurance SERP shows it as a dominant intent cluster that Domvesta currently mismatches.

**P1: Inhaber einer kleinen WEG-Verwaltung.** 1-3 staff, about 20-60 WEGs, owner decides alone.
- Goal: hand off energy and insurance admin, and be able to defend decisions in the ETV.
- Emotional state: overloaded but pragmatic.
- Journey stage: consideration → decision.
- Key questions: Is it worth it for my size? What does it cost me? How much work does it take?
- SERP evidence: user story 1, ready4energy/energiehelden24 FAQ clusters.

**P2: Objektbetreuer in einer größeren Verwaltung.** 200+ units, WEG and Miet, researches and prepares a decision for the Geschäftsführung.
- Goal: concrete scope and process, plus something forwardable.
- Emotional state: detail-oriented, risk-averse.
- Journey stage: consideration.
- Key questions: Which contract types? Which data is needed? How does the portal and the Stichtag Abrechnung work? Does it cover Mietverwaltung (Umlage/Betriebskosten)?
- SERP evidence: user story 2, Ratgeber topics on competitor sites, job ads for "Kundenbetreuer Hausverwalterkunden" (Miske & Loeck) showing the role exists.

**P3: Verwaltungsbeirat einer WEG.** A volunteer owner who checks the Verwalter's proposal and lands on the homepage via a brand search.
- Goal: verify independence, cost transparency and legal procedure.
- Emotional state: skeptical.
- Journey stage: awareness → consideration.
- Key questions: Does the Verwalter earn from this? Do we need a Beschluss? Who pays?
- SERP evidence: user story 3.

**P4: Verwalter looking for their own Pflichtversicherung.** Arrives via "Versicherung(smakler) Hausverwaltung".
- Goal: VSH/Vertrauensschaden/Cyber for the Verwaltung itself.
- Emotional state: compliance-driven.
- Journey stage: decision.
- SERP evidence: F4.

| Persona | Relevance | Clarity | Trust | Action | Total | Rating |
|---|---|---|---|---|---|---|
| P1 Inhaber kleine WEG-Verwaltung | 18/25 | 17/25 | 13/25 | 18/25 | **66/100** | Good |
| P2 Objektbetreuer größere Verwaltung | 15/25 | 14/25 | 11/25 | 9/25 | **49/100** | Needs Work |
| P3 Verwaltungsbeirat | 9/25 | 8/25 | 10/25 | 6/25 | **33/100** | Critical Mismatch |
| P4 Verwalter, eigene VSH | 5/25 | 5/25 | 9/25 | 12/25 | **31/100** | Critical Mismatch |

**Score evidence and fixes:**

**P1 (66).**
- Strengths: the hero eyebrow "Für Hausverwaltungen", the H1 promise "Weniger Aufwand", the FAQ "Wie viel Aufwand haben wir?" and "Welche Kosten entstehen?" (Provision explained), and the visible WhatsApp/phone.
- Gaps: "WEG" is never named, there is no size fit, no proof numbers and no register/location.
- Fixes:
  - Add a "Für wen" strip under the hero: "WEG- und Mietverwaltungen · ab ca. X Einheiten · Oldenburg, Weser-Ems und bundesweit".
  - Add a §34d line under the team.
  - Add one quantified result per service line.

**P2 (49).**
- Strength: the portal task list (Zählerstände, Abschläge, SEPA, Stichtag 01.01. or unterjährig) is the best-matched content on the page.
- Gaps: no Mietverwaltung angle, no data checklist, no shareable URL per service, and the only next step is a call.
- Fixes:
  - Add a dedicated service page per line with a "Was wir von Ihnen brauchen" checklist (Lieferstellen-/Zählerliste, letzte Jahresabrechnung, Policen je Objekt).
  - Add a PDF "Leistungsübersicht für Hausverwaltungen".
  - Add the secondary CTA "Verträge prüfen lassen" (upload/email).

**P3 (33).**
- Strength: Provision disclosure exists in the FAQ.
- Gaps: no statement on whether the Verwalter receives any share, no Beschluss guidance, and the CTA speaks only to Verwaltungen.
- Fixes:
  - Add FAQ items: "Erhält die Hausverwaltung eine Provision?", "Braucht der Wechsel einen Beschluss der Eigentümerversammlung?", "Wer trägt die Kosten – WEG, Eigentümer, Mieter?"
  - Add a short block "Für Eigentümer und Beiräte" with a downloadable "Entscheidungsvorlage für die Eigentümerversammlung" (builds on the existing line "Nachvollziehbar entscheiden – auch in der Eigentümerversammlung").

**P4 (31).**
- The homepage never says it does *not* cover the Verwalter's own VSH, and Ben's profile lists "Gewerbeversicherungen".
- Fix (decision needed from the client):
  - If VSH/Vertrauensschaden for the Verwaltung itself is offered, add `/vermoegensschadenhaftpflicht-hausverwaltung` as a cross-sell page (it is the dominant intent in this SERP).
  - If it is not offered, scope the insurance copy explicitly to "Objektversicherungen für Ihre verwalteten Gebäude" and target "Gebäudeversicherung Hausverwaltung" rather than "Versicherung Hausverwaltung".

**Systemic weaknesses:**
- **Trust** is the lowest dimension across all personas: no register, location, numbers or case studies on the page.
- **Action**: there is one high-commitment CTA for every journey stage.

---

## Recommendations (priority order)

### A. Structure: needed to rank non-brand

1. **`/strom-gas-hausverwaltung`** (energy service page, Hybrid format)
   - Target queries: "Energiemakler Hausverwaltung", "Strom und Gas für Hausverwaltungen", "Allgemeinstrom WEG Anbieter".
   - Title: "Strom & Gas für Hausverwaltungen und WEG – Energiemakler | Domvesta" (67 chars).
   - H1: "Strom und Gas für Hausverwaltungen: alle Lieferstellen gebündelt, Abrechnung zum Stichtag".
   - Sections:
     - Für wen (WEG / Mietverwaltung, Mindestgröße)
     - Welche Verträge (Allgemeinstrom, Heizgas Zentralheizung, Wärmepumpen-/Heizstrom)
     - Lieferstellen bündeln
     - Festpreis vs. flexible Konditionen (from the existing "Klar entscheiden" section)
     - Lieferstellenportal with real screenshots
     - Jahresabrechnung 01.01. or unterjährig
     - Ablauf + Unterlagen-Checkliste
     - Beschluss/ETV hint
     - 1-2 testimonials
     - FAQ (6-8)
     - CTA "Lieferstellen prüfen lassen" + "Erstgespräch vereinbaren"
   - Length: about 1,200-1,800 words. Schema: Service + FAQPage + BreadcrumbList.
2. **`/gebaeudeversicherung-hausverwaltung`** (insurance service page, Hybrid format)
   - Target queries: "Gebäudeversicherung Hausverwaltung", "Wohngebäudeversicherung WEG Rahmenvertrag", "Versicherungsmakler Hausverwaltung".
   - Title: "Gebäudeversicherung Hausverwaltung & WEG: Rahmenvertrag | Domvesta" (66 chars).
   - H1: "Wohngebäudeversicherung und Grundbesitzerhaftpflicht für Hausverwaltungen – im Rahmenvertrag".
   - Sections:
     - Scope statement (Objektversicherungen, not the Verwalter's VSH, unless offered)
     - Rahmenvertrag: wie er funktioniert, ab wann er sich lohnt, Vor- und Nachteile, neue Objekte aufnehmen
     - Wohngebäude: Leitungswasser, Sturm, Elementar, gleitender Neuwert, Unterversicherung
     - Grundbesitzerhaftpflicht
     - Schadenfall + KI-Schadenmanager (screenshot)
     - Beschluss/ETV
     - FAQ
     - CTA "Policen prüfen lassen"
   - Schema: Service + FAQPage. Consider InsuranceAgency for the organization.
3. **Local layer.**
   - Put "aus Oldenburg" in the homepage hero, footer NAP and schema.
   - Optionally add a regional page "Energie- & Versicherungsmakler für Hausverwaltungen in Oldenburg & Weser-Ems" (only with genuine regional content: Verwaltungen served, on-site meetings, the regional Stadtwerke/EWE context). The "Energiemakler Oldenburg" SERP has no specialist yet.
   - Do not chase generic "Versicherungsmakler Oldenburg" (B2C-dominated).
4. **Ratgeber cluster** (informational SERPs the homepage cannot win). Each article links to its service page:
   - "Allgemeinstrom in der WEG: Wer zahlt, wer entscheidet, wie wechseln?"
   - "Strom- oder Gasanbieter wechseln in der WEG: Braucht es einen Beschluss?"
   - "Rahmenvertrag Gebäudeversicherung: Ab wann lohnt er sich für Hausverwaltungen?"
   - "Jahresabrechnung zum 01.01.: Warum der Stichtag für Verwalter zählt"
   - "Unterversicherung in der WEG vermeiden"
5. **Homepage role:** keep the design. Turn sections 03 and 04 into teasers with "Mehr zu Strom & Gas →" / "Mehr zu Versicherungen →" links to the new pages. Today the page has 4 internal links, all to legal pages.

### B. Homepage quick wins (no new pages)

1. Hero eyebrow: "Für WEG- und Mietverwaltungen · Energie- & Versicherungsmakler aus Oldenburg".
2. Title option: "Strom, Gas & Versicherungen für Hausverwaltungen | Domvesta, Oldenburg" (70 chars). Add "Oldenburg", "WEG" and "Wohngebäudeversicherung" to the meta description.
3. Make the Versicherungen and Strom & Gas copy name the actual products. Today "Wohngebäude" and "Grundbesitzerhaftpflicht" appear only inside a collapsed team profile.
4. Under the team, add: "Versicherungsmakler mit Erlaubnis nach § 34d Abs. 1 GewO · Reg.-Nr. D-G6CT-WLA1I-16 · IHK Oldenburg". Label the ProvenExpert link as "Bewertungen zur Versicherungsberatung von Ben Siefkes" or replace it with Domvesta-specific B2B references.
5. Add 4-5 FAQ items: Beschluss ETV, Provision/independence (does the Verwalter receive anything?), minimum portfolio size, which contract types, service area.
6. Add a secondary CTA next to Calendly: "Verträge prüfen lassen" (mailto or form with an upload checklist).
7. Add 1-2 quantified proof points per line once available (e.g. "X Liegenschaften / Y Lieferstellen betreut", or an anonymized before/after example).
8. Fix the heading DOM so desktop/mobile variants do not concatenate inside H2s (e.g. one variant `aria-hidden`, or move the variant outside the heading).

### Cross-skill referrals
- `/seo schema`: ProfessionalService/InsuranceAgency, Person x2, FAQPage, Service per new page, BreadcrumbList.
- `/seo local`: GBP for "Energie- und Versicherungsmakler" in Oldenburg, NAP consistency (two different phone numbers), local citations.
- `/seo content`: E-E-A-T (register, case studies, author bylines for the Ratgeber).
- `/seo page`: per-page audit once the service pages exist.

---

## Limitations

- The WebSearch tool is US-located and is not Google.de. Local Pack, Google Ads, PAA boxes, featured snippets, AI Overviews and true rank positions **could not be observed**. PAA was approximated from competitors' FAQPage schema questions; ad copy was not available.
- There is no search-volume data, so persona weighting is qualitative.
- "Domvesta" returning no results reflects this index only. Google indexation must be verified separately (technical agent / GSC).
- Competitor pages were fetched raw (`--mode never`), so content injected only by JS may be under-counted.
- Persona scores are heuristic, based on the rendered DOM and existing screenshots. No analytics, heatmaps or user testing were available.
- Whether Domvesta offers VSH/Vertrauensschaden for the Verwaltung itself, its minimum portfolio size, and any shareable result numbers are client facts and need confirmation.

---

## Structured findings (audit-data.json, category "Search Experience")

```json
{
  "category": "Search Experience",
  "sxo_gap_score": 38,
  "page_type_target": "Landing Page (combined two-service brand one-pager)",
  "findings": [
    {"id": "SXO-1", "severity": "high", "title": "Single URL targets two disjoint SERP clusters (energy vs. insurance)", "recommendation": "Create /strom-gas-hausverwaltung and /gebaeudeversicherung-hausverwaltung; homepage becomes hub"},
    {"id": "SXO-2", "severity": "critical", "title": "No local signal: 'Oldenburg' absent from homepage", "recommendation": "Add location to hero, footer NAP, schema; GBP via /seo local"},
    {"id": "SXO-3", "severity": "high", "title": "Searcher vocabulary missing (Makler, WEG, Mietverwaltung, Allgemeinstrom, Wohngebäudeversicherung)", "recommendation": "Name products and roles in visible copy and headings"},
    {"id": "SXO-4", "severity": "high", "title": "Intent split: 'Versicherung Hausverwaltung' SERP dominated by Verwalter's own VSH", "recommendation": "Scope copy to Objektversicherungen or add VSH page if offered"},
    {"id": "SXO-5", "severity": "high", "title": "No structured data", "recommendation": "ProfessionalService/InsuranceAgency, Person, FAQPage, Service"},
    {"id": "SXO-6", "severity": "medium", "title": "Thin per-service depth (83 / ~50 words)", "recommendation": "1,200-1,800-word Hybrid service pages"},
    {"id": "SXO-7", "severity": "medium", "title": "No quantified proof or case studies", "recommendation": "Add numbers and 1-2 anonymized cases per line"},
    {"id": "SXO-8", "severity": "medium", "title": "Only high-commitment CTA", "recommendation": "Add 'Verträge prüfen lassen' upload/checklist CTA"},
    {"id": "SXO-9", "severity": "medium", "title": "Beirat/Eigentümer persona unaddressed (Beschluss, Provision)", "recommendation": "FAQ items + 'Für Eigentümer und Beiräte' block + ETV decision template"},
    {"id": "SXO-10", "severity": "low", "title": "Trust signals point to private-finance brand; phone mismatch homepage vs Impressum", "recommendation": "Domvesta-branded reviews/booking; consistent NAP"},
    {"id": "SXO-11", "severity": "low", "title": "Slogan headings with concatenated desktop/mobile text", "recommendation": "Query-matching subheads; hide duplicate variant from heading text"}
  ],
  "query_map": [
    {"query": "Energiemakler Hausverwaltung", "dominant_type": "Service Page", "mismatch": "high"},
    {"query": "Strom und Gas für Hausverwaltungen", "dominant_type": "Service Page (mixed with forums)", "mismatch": "medium-high"},
    {"query": "Allgemeinstrom WEG", "dominant_type": "Blog/Informational", "mismatch": "critical"},
    {"query": "Versicherungsmakler Hausverwaltung", "dominant_type": "Service Page + Hybrid guide (intent split VSH)", "mismatch": "high"},
    {"query": "Wohngebäudeversicherung WEG Rahmenvertrag", "dominant_type": "Hybrid/Informational", "mismatch": "high"},
    {"query": "Versicherungsmakler Oldenburg", "dominant_type": "Local", "mismatch": "critical"},
    {"query": "Energiemakler Oldenburg", "dominant_type": "Local directory (no specialist)", "mismatch": "high (opportunity)"},
    {"query": "Domvesta", "dominant_type": "Brand homepage", "mismatch": "aligned (no footprint yet)"}
  ],
  "personas": [
    {"name": "Inhaber kleine WEG-Verwaltung", "score": 66, "rating": "Good"},
    {"name": "Objektbetreuer größere Verwaltung", "score": 49, "rating": "Needs Work"},
    {"name": "Verwaltungsbeirat", "score": 33, "rating": "Critical Mismatch"},
    {"name": "Verwalter sucht eigene VSH", "score": 31, "rating": "Critical Mismatch"}
  ]
}
```

---

## Sources (SERP and competitor evidence)

- [energiehelden24.nrw](https://energiehelden24.nrw/) · [/energiemakler-essen](https://energiehelden24.nrw/energiemakler-essen) · [/anbieter-vattenfall-hausverwaltung](https://energiehelden24.nrw/anbieter-vattenfall-hausverwaltung)
- [ready4energy.de/hausverwaltung](https://ready4energy.de/hausverwaltung/) · [ennovex.de](https://ennovex.de/) · [wendorf-beratung.de](https://www.wendorf-beratung.de/) · [vervea.de](https://www.vervea.de/)
- [transparent-beraten.de: Versicherungen für Hausverwaltungen](https://www.transparent-beraten.de/hausverwaltung-versicherungen/) · [Gebäudeversicherung für Hausverwaltungen](https://www.transparent-beraten.de/gebaeudeversicherung/gebaeudetypen/hausverwaltung/)
- [verwalterschutz.de](https://verwalterschutz.de/) · [versicherungsmakler.ac (Aachen)](https://versicherungsmakler.ac/?p=17308) · [ancora-gmbh.de](https://www.ancora-gmbh.de/gebaeudekonzepte-fuer-hausverwaltungen-und-grosskunden/) · [kloeber-vm.de](https://kloeber-vm.de/immobilien/rahmenvertrag_immobilienversicherung) · [immoassec.de](https://www.immoassec.de/hausverwaltung/) · [hausverwaltung-versicherungen.de](https://hausverwaltung-versicherungen.de/) · [zettl.info](https://www.zettl.info/seite/weghausverwaltung)
- [allianz.de Hausverwalter-Versicherung](https://www.allianz.de/business/hausverwalter-versicherung/) · [versicherungsbote.de article](https://www.versicherungsbote.de/id/4948380/Zwischen-Preisdebatte-und-Partnerschaft---wie-Makler-mit-Hausverwaltungen-echte-Loesungen-finden/)
- [impuls.com/oldenburg](https://www.impuls.com/oldenburg) · [kennstdueinen Oldenburg](https://www.kennstdueinen.de/ergebnis-versicherungsmakler-in-oldenburg-472-4053.html) · [werkenntdenbesten Oldenburg](https://www.werkenntdenbesten.de/versicherung/oldenburg) · [jacasa Energieberater Oldenburg](https://www.jacasa.de/energieberater/ni/oldenburg)
- [finanzfrage.net thread](https://www.finanzfrage.net/g/frage/gehoert-zu-den-aufgaben-des-verwalters-preisbewusst-strom-u-gasanbieter-auszuwaehlen) · [finanztip Allgemeinstrom](https://www.finanztip.de/community/forum/thema/3764-posten-allgemeinstrom-in-der-nebenkostenabrechnung/) · [verivox](https://www.verivox.de/strom/nachrichten/billiger-strom-fuer-mieter-und-eigentuemergemeinschaften-25379/) · [VDIV 8 Tipps Energieeinkauf](https://vdiv.de/publikationen/magazine/detail/8-tipps-fuer-den-energieeinkauf) · [SWM Immobilienwirtschaft](https://www.swm.de/geschaeftskunden/strom-immobilienwirtschaft)

Generate a PDF report? Use `/seo google report`.
