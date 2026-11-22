# TODO: domvesta.de

*As of 2026-10-30, after the SEO audit (score 55/100) and the fixes in commits `737c961` and `d8815d4`. Evidence and details: `domvesta.de-audit/` (local, untracked), especially `ACTION-PLAN.md` and `findings/`.*

## 1. Right after the deploy (Niklas)

- [ ] Search Console: verify the domain if not already done (DNS TXT), submit `https://domvesta.de/sitemap.xml`, run URL Inspection on `/` and request indexing
- [ ] Search Console → Settings → "Search generative AI": should be *include* or *inherit*. It controls whether the site can appear in AI Overviews and AI Mode at all
- [ ] Bing Webmaster Tools: import from Search Console. ChatGPT Search and Copilot use Bing's index
- [ ] Test the WhatsApp link preview with a fresh URL, e.g. `https://domvesta.de/?v=1`
- [ ] Run PageSpeed Insights (mobile) on the live site. Target: LCP < 2.5 s
- [ ] Save an SEO baseline for later comparisons: `/seo drift baseline https://domvesta.de/`
- [ ] Decide what happens with `.claude/settings.json` (enables the SEO plugin) and `domvesta.de-audit/`: commit, gitignore or delete

## 2. Questions for Joshua and Ben (blocks most of section 4)

- [ ] **Which address is official?** Three are online:

  | Source | Address |
  |---|---|
  | Site / Impressum | Hermann-Allmers-Weg 3, 26122 Oldenburg |
  | ProvenExpert | Damm 33, 26135 |
  | bensiefkes.de | Raiffeisenstraße 23, 26122 |

  Is it an office clients visit, or a home office?
- [ ] **Which phone number is primary:** 0176 45179132 (contact section) or 0172 7856681 (Impressum, WhatsApp)? Is one of them WhatsApp only?
- [ ] **Email:** use info@domvesta.de everywhere? Calendly currently runs under "finanzen-bensiefkes".
- [ ] **Legal form:** Domvesta GbR? Should it appear in the Impressum?
- [ ] **Service area:** Oldenburg, Weser-Ems, Niedersachsen or nationwide?
- [ ] **The managers' own insurance:** do they also offer cover for the property manager's own liability (Vermögensschadenhaftpflicht)? Most searches for "Versicherung Hausverwaltung" mean that, not building insurance.
- [ ] **Market comparison:** how many providers do they compare, and may partners (energy suppliers, insurers, the portal) be named?

## 3. Legal texts (client / lawyer, not legal advice)

- [ ] **GitHub data processing agreement:** check whether GitHub's Data Protection Agreement covers this account. If it does, put the AVV sentence back into Datenschutz → Hosting.
- [ ] **Unchecked Datenschutz sections:** these come from the bensiefkes.de template. Check each against what Domvesta actually does and remove whatever doesn't apply:
  - Newsletter (section 6)
  - Zoom (section 8)
  - Cookies (section 4): the site probably sets no cookies
  - "Telefax"
  - The Calendly text: it describes a booking form, but Calendly only opens as a link
- [ ] **Impressum:**
  - The § 34d registration covers Ben only. Does Joshua need one too?
  - Is the statement on stakes in insurance companies needed (Erstinformation, § 15 VersVermV)?
  - Have the wording in the Streitbeilegung section checked.
- [ ] **ProvenExpert:** the profile labels Ben as "Immobilienmakler" and has the wrong address. Correct it.

## 4. Website, after the answers from section 2

- [ ] **Structured data:** add the JSON-LD graph (InsuranceAgency, WebSite, two Person entries). The code is ready in `domvesta.de-audit/findings/schema.md`. No FAQPage, no review markup.
- [ ] **Hero:** add a sentence along the lines of "Energie- & Versicherungsmakler aus Oldenburg für WEG- und Mietverwaltungen" (copy approval needed)
- [ ] **Footer:** name, address, phone, plus "Versicherungsmakler nach § 34d GewO, IHK Oldenburg"
- [ ] **Title and meta description:** add category and region. The "Fristgerechte" capitalisation is deliberately left as it is for now.
- [ ] **Headings:** add topic words, e.g. "Versicherung" in the insurance heading. Where the desktop and mobile copy variants are nearly identical, use one, since text-only readers currently see them doubled.

## 5. Small technical items (no client input needed)

- [ ] Add a self-canonical to the legal pages (`LegalPage.astro`)
- [ ] `.reveal { opacity: 0 }` hides content when JS is off. Scope it to `@media (scripting: enabled)` (`index.astro`)
- [ ] Add `<meta name="referrer" content="strict-origin-when-cross-origin">`
- [ ] Make footer and legal links at least 24 px tall, and the desktop WhatsApp button too (currently 35 px)
- [ ] Datenschutz section 08: the heading level jumps from H2 to H4
- [ ] Desktop at 1440 px: the full stop after "Ansprechpartner." touches the orb's wireframe (cosmetic)

## 6. Off-site (client, after section 2)

- [ ] Create a Google Business Profile as a service-area business, primary category Versicherungsmakler. Hide the address if it's a home office. Add Calendly as the booking link.
- [ ] Bing Places, Apple Business Connect, LinkedIn company page
- [ ] **ProvenExpert:** a separate Domvesta profile, or rename Ben's profile and correct its category. Collect reviews from Hausverwaltungen.
- [ ] **bensiefkes.de:** correct the address and add a visible link to domvesta.de
- [ ] **frankwillers.com:** link the "Domvesta GbR" mention
- [ ] **BKM Immobilien and Carlo Kuhnert:** ask for a reference link, plus a named contact and one concrete result for the testimonials
- [ ] **Directories**, once the address and phone are fixed, with identical details everywhere: Gelbe Seiten, Das Örtliche, 11880, wlw.de, the IHK Oldenburg directory, VDIV chapters, Xing

## 7. Content (month 2)

- [ ] **Strom & Gas section:** 150–250 more words (currently 65). Cover Allgemeinstrom, Heizgas and heat-pump electricity, bundling supply points, fixed vs. flexible terms, billing date, Beschluss.
- [ ] **Versicherungen section:** 150–250 more words (currently 74). Make clear it's insurance for the managed *buildings*. Cover Wohngebäude (Elementar, Unterversicherung, gleitender Neuwert), Grundbesitzerhaftpflicht, Rahmenvertrag, claims.
- [ ] **Copy drafts ready for approval** in `domvesta.de-audit/GEO-ANALYSIS.md` → "Content reformatting suggestions": hero, section 02 intro, footer line, all 5 FAQ answers, new questions, headings
- [ ] **FAQ:** 4–6 new answers of 40–80 words each, each naming "Domvesta":
  - Is a Beschluss needed?
  - Does the manager receive a commission?
  - Is there a minimum portfolio size?
  - Which insurances do you cover?
  - What is a Rahmenvertrag?
  - Which region do you serve?
- [ ] **Trust signals:**
  - Founders' full names and one qualification each, shown outside the collapsed cards
  - § 34d next to the team
  - The ProvenExpert score with source and date
- [ ] Second, lower-effort call to action, e.g. "Verträge prüfen lassen"

## 8. Later / when the trigger is met

- [ ] **Service pages** once each topic has about 800 words of real content (see `docs/seo_seitenstruktur.md`). Specs in `findings/sxo.md`: `/strom-gas-hausverwaltung`, `/gebaeudeversicherung-hausverwaltung`
- [ ] **Guide articles:** Allgemeinstrom in der WEG; switching supplier and Beschluss; when a Rahmenvertrag pays off; avoiding Unterversicherung
- [ ] **Brand:** 2–3 short YouTube explainers (on YouTube, "Domvesta" currently returns a Moscow bridal salon); a trademark check on "Domvesta"
- [ ] **Re-audit** in about 3 months: `/seo audit https://domvesta.de/`, `/seo drift compare`, PageSpeed with an API key
