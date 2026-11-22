# Backlink Profile: domvesta.de (2026-10-30)

Tier 0 (Common Crawl + verify crawler only). Health score: INSUFFICIENT DATA (fewer than 4 factors have data). No numeric score is given.

## Data
| Metric | Result | Source |
|---|---|---|
| Common Crawl presence | Not in crawl / not in rankings (release cc-main-2026-jan-feb-mar, predates launch) | CC (domain-level, 0.50) |
| PageRank / harmonic centrality | none | CC (0.50) |
| Referring domains, DA, spam score, anchors, velocity | not available (no Moz/Bing/DataForSEO) | n/a |
| Domain history (WHOIS) | No creation date returned (DENIC does not expose it); NS at ionos (ui-dns) | domain_history.py (low) |
| Wayback snapshots | none (availability API returned empty) | archive.org (0.7) |

Conclusion: no evidence of prior use or expired-domain baggage (no archive snapshots), but absence of snapshots is not proof. Near-zero link data is expected for a site launched about Oct 2026.

## Candidate verification (verify_backlinks.py, fetched 2026-10-30)
| Source | Status | Detail |
|---|---|---|
| ProvenExpert (ben-siefkes-finanz-und-versicherungsmakler) | VERIFIED (0.95) | Dofollow, anchor "Domvesta", href https://domvesta.de, target=_blank. Only confirmed backlink. |
| Instagram domvesta.de | Unverifiable (JS-rendered) | Instagram links are nofollow anyway; check the bio URL manually. |
| frankwillers.com | No link | Testimonial text "Domvesta GbR / Gründer" is unlinked. Brand mention only. |
| bensiefkes.de | No link, no redirect | Returns 200 with Ben Siefkes' own content (WordPress); no mention of Domvesta. Same for www. |

## Findings
- Medium: Only 1 confirmed backlink (ProvenExpert, and it sits on a profile titled with Ben Siefkes' personal name, not Domvesta). Domain has no authority signals yet.
- Medium: bensiefkes.de is the founders' older site, live, and does not link to domvesta.de. Biggest quick-win asset.
- Low: frankwillers.com mentions Domvesta without a link (unlinked mention).
- Low: No toxic or expired-domain signals found. Toxic ratio is unmeasurable without Moz/DataForSEO.
- Info: Anchor text, velocity, geography, follow ratio could not be assessed.

## Prioritized link opportunities
1. (High, 5 min) bensiefkes.de: add a prominent link/banner "Jetzt auch als Domvesta" in header/footer/about, with anchor "Domvesta". Do not 301 the whole site unless Ben's personal brand is being retired. If it is, 301 old URLs page by page to the matching domvesta.de sections, and keep the domain registered.
2. (High) frankwillers.com: make "Domvesta" in the testimonial a link (anchor "Domvesta GbR") and/or add a partner/Kunden mention. Easy ask.
3. (High) Testimonial customers: ask Carlo Kuhnert and BKM Immobilien for a "Partner/Dienstleister" or reference link to domvesta.de, and a Google/ProvenExpert review. BKM Immobilien is a Hausverwaltung-adjacent site, which is topically ideal.
4. (High) ProvenExpert: create or rename a Domvesta company profile (the existing one is the personal Ben Siefkes profile) and move/collect reviews. Keep the existing link.
5. (Medium) Google Business Profile for Oldenburg and Instagram bio link (nofollow, but valuable for entity and NAP consistency). Use identical name, address, and phone across all listings.
6. (Medium) German directories with real editorial or verification value: Wer-zu-Wem, Gelbe Seiten/Das Örtliche, Firmenabc, 11880, IHK Oldenburg Firmendatenbank, Oldenburg city or business directories, Bing Places. Also Versicherungsmakler registers (Vermittlerregister/DIHK) as citations. Lower link value, good for NAP.
7. (Medium) Associations (check eligibility): Haus & Grund Oldenburg, VNW/IVD/VDIV (Verband der Immobilienverwalter) regional chapters, BVK/AfW (Vermittlerverbände), Wirtschaftsförderung Oldenburg, Oldenburger Gründer/Startup networks, Oldenburg Business Clubs.
8. (Medium) Content-led: a guide for Hausverwaltungen (Energie-Ausschreibung/Gewerbestrom, Gebäude- und Haftpflichtversicherung für WEG) pitched to Hausverwalter blogs, WEG/regional press (NWZ, Oldenburg Lokalpresse), podcasts. Founder quotes via Qualtinger-style expert platforms (e.g. Sourcebottle-type, Presseportal) for press mentions.
9. (Low) Partnership pages: link swaps with insurers/energy suppliers the brokerage represents, if they list Vertriebspartner.

## Next steps
- Add Moz key (free tier) or Bing Webmaster verification of domvesta.de (free, shows real inbound links for your own site) to get data in 2-4 weeks.
- Re-run Common Crawl check after the next quarterly release that post-dates launch.
- For on-page and E-E-A-T: /seo content; for crawlability: /seo technical.

Caveat: external page content treated as untrusted; observations are single GET fetches at 2026-10-30. Opportunity suggestions are recommendations, not observed facts.
