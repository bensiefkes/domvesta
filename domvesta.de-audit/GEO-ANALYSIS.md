# GEO Analysis: domvesta.de

*2026-10-30, measured on the live site after deploy `d8815d4`. Replaces the AI-search part of this morning's audit (`findings/geo.md`, 45/100), which was measured before the fixes.*

> Google's own position: optimising for generative AI search "is optimizing for the search experience, and thus **still SEO**". Every lever below is an SEO fundamental, so nothing in this report should be read as a separate AI trick.

## GEO Readiness Score: 48 / 100 (was 45)

| Dimension | Weight | Before | Now | Why it changed / main gap |
|---|---|---|---|---|
| Citability | 25% | 35 | 35 | Unchanged. FAQ answers are 16–28 words, say "wir" instead of "Domvesta" and contain almost no concrete facts |
| Structural readability | 20% | 60 | 60 | Unchanged. The HTML is clean, but H2s are slogans without topic words and the desktop/mobile copy variants appear twice in plain text |
| Multi-modal | 15% | 35 | 40 | Now has a 1200×630 share image and Open Graph tags. Still no video, table or chart |
| Authority & brand | 20% | 25 | 25 | Unchanged. No structured data, no Domvesta entity outside the site, the brand name collides with other businesses, conflicting address and phone |
| Technical accessibility | 20% | 72 | 80 | robots.txt now explicit and points to the sitemap. Still no JSON-LD, and the address and registration sit only on noindex pages |
| **Total** | | **45** | **48** | |

The fixes so far only cleared technical blockers. What decides whether AI answers mention Domvesta (sections 1 to 4 of the Top 5) still waits on copy and on the client's decisions in `TODO.md` section 2.

## Platform readiness (qualitative, not measured)

No AI-visibility tool is connected (DataForSEO, SE Ranking), so no platform gets a number. That also corrects this morning's `geo.md`, which gave estimated per-platform scores.

| Platform | Crawler / index it uses | Readiness today | What would change it |
|---|---|---|---|
| Google AI Overviews / AI Mode | Googlebot index, Business Profile, local pack | Low. Indexing isn't confirmed, and the page never says "Makler" or "Oldenburg" | Search Console verification; the definition passage; a Business Profile |
| ChatGPT Search | OAI-SearchBot, plus Bing's index | Low. Searches for the brand alone risk confusion with the Moscow bridal salon | Bing Webmaster Tools; Bing Places; the definition passage |
| Perplexity | PerplexityBot; retrieves by matching passages to the question | Low. It needs the exact words "Versicherungsmakler … Oldenburg … Hausverwaltung", which aren't on the page | Definition passage and FAQ rewrite (pays off fastest here) |
| Claude search | Claude-SearchBot | Low, for the same reasons as Perplexity | Same |
| Bing Copilot | Bing index, Bing Places | Low. Not verified in Bing Webmaster Tools, no Places listing | Bing Webmaster Tools, Bing Places |

**What to check by hand monthly:** ask ChatGPT, Perplexity and Google AI Mode "Versicherungsmakler für Hausverwaltungen in Oldenburg" and "Wer ist Domvesta?". Note whether Domvesta appears and which sources get cited.

## AI crawler access

`robots.txt` (live since today): `User-agent: *` / `Allow: /` / `Sitemap: https://domvesta.de/sitemap.xml`. Each crawler below was tested by requesting the live homepage with its user agent. All got HTTP 200 and the same HTML, so GitHub's CDN blocks none of them.

**Search and citation crawlers**, which decide whether a page can be cited:

| Crawler | Decides | Status |
|---|---|---|
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed (200) |
| OAI-SearchBot | Citations in ChatGPT Search | Allowed (200) |
| Claude-SearchBot | Citations in Claude's search | Allowed (200) |
| PerplexityBot | Perplexity's index | Allowed (200) |
| bingbot | Bing's index, which feeds Copilot and ChatGPT Search | Allowed (200) |
| Applebot | Siri, Spotlight, Safari search | Allowed (200) |

**Training crawlers**, which only decide whether content may be used to train models:

| Crawler | Decides | Status |
|---|---|---|
| GPTBot | OpenAI model training | Allowed (200) |
| ClaudeBot | Anthropic model training | Allowed (200) |
| Google-Extended | Gemini/Vertex training and grounding. Does **not** affect AI Overviews | Allowed (no rule) |
| Applebot-Extended | Apple Intelligence training (an opt-out label, not a crawler) | Allowed (no rule) |
| CCBot, Bytespider | Training data sets | Allowed (200) |

**Fetches a user triggers:**
- ChatGPT-User, Claude-User and Perplexity-User: allowed (200).
- Google-Agent and Google-GeminiNotebook ignore robots.txt anyway.

**Recommendation:** keep allowing everything. A new brand whose name is already taken benefits from being in future training data, so blocking training crawlers would only hurt.

**Also check in Search Console:** the "Search generative AI" control (Settings, since 2026-08-31) should be on *include* or *inherit*. This setting decides whether the site can appear in AI Overviews and AI Mode at all. It is not a ranking signal.

## llms.txt status

- `/llms.txt`, `/llms-full.txt` and `/.well-known/llms.txt` return 404. There is no RSL licence file (`/license.xml`), and the site doesn't need one.
- **Rating: optional, no score weight.** Google says llms.txt files neither help nor hurt in Search, and no major AI provider has confirmed using them. For a one-page site it would only repeat what the HTML already says.
- **If you add one anyway**, do it last, after the address decision, so it carries the final details. Template for `public/llms.txt`:

```markdown
# Domvesta
> Domvesta ist ein Energie- und Versicherungsmakler aus Oldenburg für Hausverwaltungen (WEG- und Mietverwaltungen). Inhaber: Ben Siefkes und Joshua de Buhr.

## Seiten
- [Startseite](https://domvesta.de/): Strom, Gas und Gebäudeversicherungen für Hausverwaltungen, Ablauf, Kundenstimmen, häufige Fragen
- [Impressum](https://domvesta.de/impressum/): Anschrift, Vermittlerregister (§ 34d Abs. 1 GewO, D-G6CT-WLA1I-16), IHK Oldenburg

## Kontakt
- E-Mail: info@domvesta.de
- Telefon: [Hauptnummer nach Kundenentscheidung]
- Region: [Einzugsgebiet nach Kundenentscheidung]
```

## Brand mention analysis

Searched this morning (`findings/geo.md`) and re-checked now: a web search for `"Domvesta" Oldenburg Hausverwaltung` still finds **no third-party page** mentioning the business.

| Platform | Domvesta (Oldenburg) | Collision / notes |
|---|---|---|
| YouTube | Nothing | The top 10 for "domvesta" all belong to a Moscow bridal salon ("Дом Весты"). YouTube is the off-site signal most strongly linked to AI citations (Ahrefs, Dec 2025) |
| Wikipedia / Wikidata | Nothing | Not notable enough yet. Don't create an article |
| Reddit | Couldn't be checked (blocked); presumably nothing | |
| LinkedIn | Only Ben's personal profile | No company page |
| Instagram | @domvesta.de, linked from the site | The bio should say category and city |
| ProvenExpert | Ben's personal profile, 4.91/5 from 56 ratings, links to domvesta.de | Shows a different address (Damm 33) and calls him "Immobilienmakler" |
| Company registers | Nothing in Germany | Only "MB Domvesta" in Lithuania (Northdata) |
| Other domains | n/a | domvesta.com is a Bulgarian nursing home; domvesta.ru is the Moscow bridal salon |

AI systems work out who a brand is from the sources that mention it together with other facts. Right now the strongest "Domvesta" signal online is a Russian bridal salon, and the only page linking Domvesta to Hausverwaltungen and Oldenburg is ProvenExpert, under Ben's personal name and with a conflicting address.

## Passage-level citability

This checks whether a single passage, lifted out on its own the way AI answers quote, still says something useful and true. The copy is unchanged from this morning; terms counted in the live HTML:

| Term on the page | Count |
|---|---|
| "Domvesta" | 6 |
| "Hausverwaltung" | 4 |
| "Oldenburg" | **0** |
| "Makler" | **0** |
| "§ 34d" | **0** |
| "Allgemeinstrom" | **0** |

The Wohngebäude and Grundbesitzerhaftpflicht mentions (1 each) are inside the collapsed founder card.

| Passage | Words | Answer first | Names Domvesta | Concrete fact | /10 |
|---|---|---|---|---|---|
| FAQ "Welche Kosten entstehen?" | 20 | yes | no | yes (commission model) | 7 |
| FAQ "Müssen alle Verträge gleichzeitig wechseln?" | 16 | yes ("Nein.") | no | no | 5 |
| FAQ "Wer betreut uns nach dem Abschluss?" | 25 | yes | no | no | 5 |
| FAQ "Wie viel Aufwand haben wir?" | 28 | partly | no | no | 4 |
| FAQ "Können neue Liegenschaften dazukommen?" | 19 | yes ("Ja.") | no | "Rahmenvertragslösung" not explained | 4 |
| Intro section 02 "Wir bündeln Ihre Strom-, Gas- und Versicherungsverträge …" | 25 | yes | no | no | 5 |
| Section 03 Strom & Gas | 21 plus a task list | no | no | task list only | 3 |
| Section 04 Versicherungen | 11 plus 3 cards | partly | no | "Rahmenverträge für Gebäudeversicherungen" | 4 |

**Other weaknesses:**
- **Lost on extraction:** a common text-extraction tool (trafilatura) kept 3,165 characters and dropped every heading and FAQ question, so an AI quoting the page sees answers without their questions.
- **Hidden specifics:** the most specific facts (insurance lines, "seit 2019/2021") sit in collapsed founder cards.
- **No date:** the same tool now dates the page 2020-01-01. There is no `dateModified` anywhere.

## Server-side rendering check

**Passes.** The page is static Astro HTML with no client-side app shell (`is_spa: false`, `mode_used: raw`). All copy, FAQ answers and founder cards are in the raw HTML; JavaScript only adds the orb and animations. Crawlers that don't run JavaScript (GPTBot, PerplexityBot and others) see the full content. One related item is still open: `.reveal { opacity: 0 }` hides content visually when JS is off (`TODO.md` section 5). It doesn't affect text extraction.

## Top 5 highest-impact changes

Each item lists:
- **Why:** the observation it rests on
- **Needs:** what it waits for
- **Failed if:** how you'd know it didn't work
- **Watch:** an indicator you can track without re-running the audit

### 1. Say on the page who Domvesta is, what it does and where (copy, about 30 min plus approval)
- **What:** add a definition passage in the hero or section 02 intro, plus a footer address line with the § 34d registration. Drafts are in A and B under "Content reformatting suggestions".
- **Why:** the only indexable page has 0 × "Makler", 0 × "Oldenburg" and 0 × "§ 34d". Answer engines can't attach the category or location to the brand.
- **Needs:** client approval of the wording. The footer line also needs the address and phone decision (`TODO.md` section 2).
- **Failed if:** six weeks after deploy, Search Console shows no impressions for queries containing "makler" or "oldenburg".
- **Watch:** the Search Console query report, filtered for "makler" or "oldenburg"; the manual monthly check of ChatGPT and Perplexity.

### 2. JSON-LD entity graph (about 45 min, code ready)
- **What:** InsuranceAgency, WebSite and two Person entries, with `sameAs` links (Instagram, ProvenExpert, later Business Profile and LinkedIn), `knowsAbout`, `areaServed` and `dateModified`. The code is in `findings/schema.md`.
- **Why:** zero structured data, on a brand name that is already taken. This is the cheapest unambiguous way to tell machines which "Domvesta" this is.
- **Needs:** the address and phone decision. **Unblocks:** a matching Business Profile, so that both carry identical details.
- **Failed if:** validator.schema.org reports errors, or Search Console doesn't detect the markup within two weeks.
- **Watch:** Search Console → Enhancements. No rich result is expected; the value is identifying the entity.

### 3. Domvesta's presence beyond the website (half a day to a day)
- **What:**
  - Google Business Profile as a service-area business, category Versicherungsmakler
  - Bing Places, which feeds Copilot and ChatGPT
  - A LinkedIn company page linked from both founders' profiles
  - A Domvesta profile on ProvenExpert, or Ben's profile corrected
  - The Instagram bio with "Energie- & Versicherungsmakler für Hausverwaltungen · Oldenburg"
- **Why:** no third-party source currently ties Domvesta to the category and city. Brand mentions are linked about 3× more strongly to AI citations than backlinks (Ahrefs, 75,000 brands, Dec 2025).
- **Needs:** the address and phone decision, so every listing shows identical details.
- **Failed if:** a search for "Domvesta Oldenburg" still shows conflicting addresses after four weeks.
- **Watch:** the Business Profile's search and call figures; Bing Webmaster Tools inbound links.

### 4. Rewrite the FAQ and add questions people actually ask (2–3 h plus client facts)
- **What:**
  - Rewrite the five FAQ answers at 40–80 words each. Each should open with a direct answer that names Domvesta and add one concrete fact.
  - Add 4–6 new questions: region, which insurances, registration, Rahmenvertrag, fixed vs. flexible price.
  - Drafts are in C under "Content reformatting suggestions".
- **Why:** AI answers quote single passages. The current answers stripped of context say "wir/uns" with no subject, and the best one scores 7/10.
- **Needs:** facts from Joshua and Ben (region, insurance lines, number of providers compared).
- **Don't add FAQPage schema:** Google retired FAQ rich results for all sites on 7 May 2026, and no AI-citation benefit is confirmed.
- **Failed if:** after two months of monthly manual checks in Perplexity and ChatGPT, Domvesta's FAQ wording never shows up for the test questions.
- **Watch:** Search Console impressions for question-style queries ("wer", "was kostet", "rahmenvertrag").

### 5. Search Console and Bing Webmaster Tools (30 min, no blockers, do now)
- **What:**
  - Verify domvesta.de in Search Console and submit the sitemap.
  - Use URL Inspection on `/` and request indexing.
  - Confirm the "Search generative AI" setting is include or inherit.
  - Import the site into Bing Webmaster Tools.
- **Why:** nobody has confirmed the page is indexed, and the earlier draft site was deliberately noindexed. ChatGPT Search and Copilot depend on Bing's index.
- **Unblocks:** every measurement above.
- **Failed if:** URL Inspection still says "URL is not on Google" 14 days after requesting indexing.
- **Watch:** Search Console impressions for "domvesta"; Bing Webmaster Tools' count of indexed pages.

**Longer term (high impact, high effort):**
- Two or three short YouTube explainers under the Domvesta name, e.g. "Rahmenvertrag Gebäudeversicherung für Hausverwaltungen erklärt", to take back part of the "domvesta" YouTube results.
- One original, quotable piece, e.g. a short guide "Allgemeinstrom in der WEG" with real figures from their own portfolio.
- A trademark check on "Domvesta" before investing more in the name.

## Schema recommendations (for AI discoverability)

Ready-made code is in `findings/schema.md`. In short:
- **One `@graph` on the homepage only**, containing:
  - InsuranceAgency (`#organization`), the most specific schema.org type for a § 34d broker. Energy brokerage goes into `hasOfferCatalog` and `knowsAbout`.
  - WebSite
  - Person entries for Ben Siefkes and Joshua de Buhr, linked with `worksFor`
  - `sameAs` links, plus `dateModified` on the page
- **Use identical details everywhere:** the name, address and phone must match the Impressum and the Business Profile exactly. That's why this waits on `TODO.md` section 2.
- **Don't add:**
  - FAQPage: rich result retired 7 May 2026, AI benefit unconfirmed
  - Review or AggregateRating for your own testimonials or Ben's ProvenExpert rating: self-serving reviews aren't eligible
  - HowTo
  - BreadcrumbList: a one-page site doesn't need it
  - Any schema on the noindex legal pages

## Content reformatting suggestions

These are drafts for the client to approve. Wording in [brackets] needs their facts. Nothing here has been changed on the site. Where a text has desktop and mobile variants, keep the short variant for phones.

**A. Hero.** Current: eyebrow "Für Hausverwaltungen", lede "Verträge bündeln. Unterlagen digital finden. Fristgerechte Abrechnung."

- Eyebrow: `Energie- & Versicherungsmakler · für Hausverwaltungen`. It's short enough for phones and adds the category without touching the H1.
- Desktop-only continuation of the lede: `Domvesta aus Oldenburg bündelt Strom-, Gas- und Versicherungsverträge von WEG- und Mietverwaltungen und übernimmt die Abstimmung mit Versorgern und Versicherern.`

**B. Section 02 intro.** Currently "Wir bündeln Ihre Strom-, Gas- und Versicherungsverträge …", which names no subject. This becomes the passage AI answers can quote:

> Domvesta ist ein Energie- und Versicherungsmakler aus Oldenburg für Hausverwaltungen. Ben Siefkes und Joshua de Buhr bündeln Strom-, Gas- und Versicherungsverträge von WEG- und Mietverwaltungen [in Oldenburg und im Nordwesten / bundesweit], vergleichen Preise und Leistungen, halten die Unterlagen je Liegenschaft digital bereit und übernehmen die Kommunikation mit den Anbietern.

**Footer line** (after the address decision): `Domvesta · Ben Siefkes & Joshua de Buhr · [Anschrift] · [Telefon] · Versicherungsvermittler nach § 34d Abs. 1 GewO, Reg.-Nr. D-G6CT-WLA1I-16, IHK Oldenburg`

**C. FAQ, the five existing answers.** These only restate facts the site already states:

1. *Wie viel Aufwand haben wir?*: "Für die Hausverwaltung bleibt der Aufwand gering: Sie stellen Domvesta die vorhandenen Verträge und Abrechnungen zur Verfügung und geben die nächsten Schritte frei. Domvesta prüft die Unterlagen, vergleicht Angebote, stimmt sich mit Energieversorgern und Versicherern ab und begleitet die Umstellung bis zum Abschluss."
2. *Welche Kosten entstehen?*: "Für Hausverwaltungen ist die Beratung durch Domvesta kostenlos. Kommt ein Vertrag zustande, erhält Domvesta eine Provision vom Energieversorger oder von der Versicherungsgesellschaft. Die Hausverwaltung bekommt von Domvesta keine Rechnung."
3. *Müssen alle Verträge gleichzeitig wechseln?*: "Nein. Domvesta berücksichtigt die Laufzeit und Kündigungsfrist jedes bestehenden Vertrags. Ein Bestand wird deshalb schrittweise umgestellt, jeweils zum [nächstmöglichen Termin]; bis dahin laufen die bisherigen Verträge normal weiter."
4. *Können neue Liegenschaften dazukommen?*: "Ja. Neue Objekte nimmt Domvesta in die bestehende Rahmenvertragslösung auf. Ein Rahmenvertrag legt für alle Objekte einer Hausverwaltung gemeinsame Konditionen fest. Domvesta klärt mit dem Anbieter, zu welchen Konditionen und unter welchen Voraussetzungen das neue Objekt aufgenommen wird."
5. *Wer betreut uns nach dem Abschluss?*: "Domvesta bleibt nach dem Abschluss persönlich zuständig: Joshua de Buhr für Strom und Gas, Ben Siefkes für Versicherungen. Bei Rückfragen, Vertragsänderungen oder Schadensfällen melden Sie sich bei Domvesta, und Domvesta übernimmt die Abstimmung mit dem Anbieter."

**C2. New questions** (facts in brackets come from the client):

- *Für wen arbeitet Domvesta?*: "Domvesta arbeitet für WEG- und Mietverwaltungen [in Oldenburg, im Nordwesten / bundesweit]. [Mindestgröße, z. B. ab … Einheiten, falls es eine gibt.]"
- *Welche Versicherungen vermittelt Domvesta?*: "Für die verwalteten Objekte vermittelt Domvesta Wohngebäudeversicherungen und Grundbesitzerhaftpflicht, auf Wunsch als Rahmenvertrag für den ganzen Bestand, außerdem Gewerbeversicherungen. [Vermögensschadenhaftpflicht für die Verwaltung selbst: ja/nein.]"
- *Ist Domvesta als Versicherungsvermittler registriert?*: "Ja. Ben Siefkes ist Versicherungsvermittler mit Erlaubnis nach § 34d Abs. 1 GewO und im Vermittlerregister unter D-G6CT-WLA1I-16 eingetragen; zuständig ist die IHK Oldenburg."
- *Festpreis oder flexibler Stromtarif – was passt zu einer WEG?*: Joshua writes the substance, explaining the differences, opportunities and risks the way section 05 promises. This is the most citable generic question on the page.

Avoid "unabhängig" in all of these: § 34d Abs. 1 GewO covers both Makler and Vertreter.

**D. Headings: keep the slogan, add the topic.**

| Current H2 | Suggested |
|---|---|
| "Strom und Gas. Digital geordnet." | "Strom und Gas für Hausverwaltungen. Digital geordnet." |
| "Passender Schutz. Weniger Aufwand." | "Versicherungen für Ihre Objekte. Passender Schutz." |
| "Persönlich da. Langfristig an Ihrer Seite." | "Ihr Team in Oldenburg. Persönlich da." (after the address decision) |

**E. Duplicate text in machine-read copy.** The "Schluss mit" H2 contains both the desktop and the mobile variant ("Hohe Preise rechtfertigen Preise rechtfertigen …"). Text extractors read both. Where the two variants only differ in length, a single text with CSS hyphenation or clamping would avoid the duplication.

**F. Freshness.** Add `dateModified` in the JSON-LD, and optionally a small visible "Stand: Oktober 2026" under the FAQ.

## Method

- **Rendering:** `render_page.py https://domvesta.de/ --mode auto --json`, run on the live site after the deploy: raw HTML, `is_spa: false`, 0 structured-data blocks, 10 Open Graph tags plus `twitter:card`, 3,165 characters of extracted text.
- **Crawler access:** curl requests with 14 crawler user agents against `/`; status checks for `robots.txt`, `llms.txt` and `license.xml`.
- **Term counts and passages:** counted on the visible text of the live HTML. FAQ and section copy read from `src/pages/index.astro` at `d8815d4`.
- **Brand data:** carried over from `findings/geo.md` (same day: YouTube, Wikipedia/Wikidata, Northdata, domvesta.com and domvesta.ru, ProvenExpert), plus a re-check by web search. That search tool is US-based and doesn't show Google.de results.
- **Not measured:** live answers from AI platforms (no DataForSEO connected), Reddit, and Google.de results pages.
