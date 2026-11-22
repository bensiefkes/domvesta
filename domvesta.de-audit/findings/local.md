# Local SEO Findings: domvesta.de (2026-10-30)

Score: 31/100. Type: SAB-leaning hybrid (address only in Impressum/Datenschutz, no service-area copy, no Maps). Vertical: Insurance/energy broker (B2B, Hausverwaltungen).

| Dimension | Weight | Score |
|---|---|---|
| GBP signals | 25 | 3/25 (no GBP found, no Maps/place refs) |
| Reviews & reputation | 20 | 9/20 (45 ProvenExpert reviews, 4.91, but on a different entity; none on domvesta.de aggregated) |
| Local on-page | 20 | 5/20 (no area served on homepage; "Oldenburg" absent from title/H1/meta/body) |
| NAP & citations | 15 | 3/15 (3 addresses, 2 phones, 2 emails, 2 brand names) |
| Local schema | 10 | 3/10 (schema agent handles; requirements below) |
| Local links/authority | 10 | 8/10 (vermittlerregister + IHK referenced, Instagram, ProvenExpert; no directory links) |

## Findings
1. CRITICAL - Three conflicting addresses across the entity.
   - domvesta.de Impressum: Hermann-Allmers-Weg 3, 26122 Oldenburg (src/data/site.ts legal.street)
   - ProvenExpert JSON-LD LocalBusiness: Damm 33, 26135 Oldenburg
   - bensiefkes.de Impressum: Raiffeisenstrasse 23, 26122 Oldenburg
   Fix: decide the authoritative address (or hide it on ProvenExpert if SAB), update the other two, and add a 301/notice on bensiefkes.de to domvesta.de.
2. CRITICAL - No area-served statement on the homepage. grep of src/pages/index.astro finds no "Oldenburg", "Weser-Ems", "Niedersachsen" or "bundesweit"; Oldenburg appears only in Impressum/Datenschutz/IHK. Title: "Domvesta – Strom, Gas und Versicherungen für Hausverwaltungen". Fix: add one visible sentence in hero/Kontakt/footer, e.g. "Sitz in Oldenburg, Hausverwaltungen in Weser-Ems, Niedersachsen und bundesweit per Videocall" (state the true scope), put "Oldenburg" in meta description, and show city + phone in the footer. If bundesweit, say so explicitly; do not claim a local area that is not served.
3. HIGH - Phone split. Homepage shows both 0176 45179132 (tel:+4917645179132) and 0172 7856681 (WhatsApp; also Impressum, ProvenExpert, bensiefkes.de). The 0172 number is the one on every external profile; 0176 appears only on domvesta.de. Fix: use one primary number (recommend 0172 7856681, matching all external listings) in Impressum, Kontakt, schema `telephone`; keep the second only as WhatsApp `contactPoint` if truly different, labelled.
4. HIGH - Email split: info@domvesta.de (site, Impressum) vs finanzen@bensiefkes.de (bensiefkes.de) and Calendly account "finanzen-bensiefkes". Align and redirect.
5. HIGH - Brand/entity split. ProvenExpert profile is "Ben Siefkes - Finanz- und Versicherungsmakler", categorised as Immobiliendienstleistung/Immobilienmakler ("Immobilienmakler Domvesta" label), text about selling homes in Oldenburg, with Domvesta as a side mention. 45 reviews (4.91 avg, ratingCount 56 in JSON-LD, reviewCount 45; latest 2026-07-17) are mostly B2C advisory reviews, none from Hausverwaltungen. Domvesta gets no review equity and the category is wrong (Immobilienmakler vs Versicherungs-/Energiemakler). Fix: create a separate ProvenExpert profile "Domvesta" (or rename), correct the category, and link both ways; collect Hausverwaltung reviews for Domvesta. Do not copy the 45 reviews into Domvesta schema (they belong to Ben Siefkes personally; marking them up on domvesta.de would be misleading).
6. HIGH - No Google Business Profile found. Bing queries for "Domvesta Oldenburg" returned no Domvesta results; Gelbe Seiten search URL returned 404; Google search blocked by consent redirect. Treat as unverified: confirm in Google Maps. Recommended: create/claim GBP as service-area business (hide address if no client visits), primary category "Versicherungsmakler" (Insurance broker; fallback "Versicherungsagentur"), secondary "Energieberater" / "Energiedienstleister" only if matching real services. Service areas: Oldenburg, Weser-Ems, plus other regions actually served. Verify by video. Add Calendly link as appointment URL, WhatsApp, Instagram.
7. MEDIUM - Address on external pages shown with a home/office dilemma: Hermann-Allmers-Weg is residential-style. If it is a home office, hide it from GBP (SAB) while keeping it in the legal Impressum.
8. MEDIUM - Impressum registration data (D-G6CT-WLA1I-16, § 34d) belongs to Ben Siefkes personally; Domvesta as a firm is not shown. Verify Domvesta's own legal form/registration (§ 34d / § 34c, Handelsregister if GmbH/UG) and whether the register entry lists the company; an unregistered firm name next to a personal registration is a trust and compliance issue. Not an SEO ranking factor but a E-E-A-T trust signal.
9. MEDIUM - bensiefkes.de remains live with its own LocalBusiness-type content, Divi/WordPress, pointing to a different address and email. Duplicate entity. Fix: 301 to domvesta.de, or cross-link with sameAs/founder relationship.
10. LOW - No review widget or testimonials-source attribution tying section "Kundenstimmen" to ProvenExpert; add a link to the Domvesta profile once it exists.

## Schema requirements (local only, schema agent writes markup)
- Type: InsuranceAgency (subtype of FinancialService/LocalBusiness) or ["InsuranceAgency","ProfessionalService"], `@id` https://domvesta.de/#organization.
- name "Domvesta" (exactly one form); url; telephone (+49 172 7856681 in E.164, same as everywhere); email.
- address PostalAddress (Hermann-Allmers-Weg 3, 26122 Oldenburg, DE) only if kept public; otherwise rely on areaServed (Oldenburg, Weser-Ems, Niedersachsen / Country DE).
- geo to 5 decimals only if address is public; skip for SAB without public address.
- founder/employee Person for Ben Siefkes and Joshua de Buhr; sameAs: Instagram, ProvenExpert (Domvesta profile), Calendly not needed.
- No aggregateRating from third-party reviews unless Domvesta's own profile supports it (Google guidelines: self-serving/not-about-this-entity).
- openingHoursSpecification: none published; add hours (even "by appointment") to site and GBP.

## NAP audit
| Source | Name | Address | Phone | Email |
|---|---|---|---|---|
| domvesta.de Impressum | Ben Siefkes & Joshua de Buhr, Energie- und Versicherungsmakler | Hermann-Allmers-Weg 3, 26122 | +49 172 7856681 | info@domvesta.de |
| domvesta.de Kontakt/Home | Domvesta | (none) | 0176 45179132 + 0172 7856681 (WhatsApp) | info@domvesta.de |
| ProvenExpert | Ben Siefkes - Finanz- und Versicherungsmakler | Damm 33, 26135 | +49 172 7856681 | n/a |
| bensiefkes.de Impressum | Ben Siefkes Finanzdienstleistungen | Raiffeisenstrasse 23, 26122 | +49 172 7856681 | finanzen@bensiefkes.de |
| Directories (Gelbe Seiten, 11880, Das Oertliche, Google) | not found/unverified | | | |

## Citation opportunities (German B2B broker)
Tier 1 (do first): Google Business Profile, Bing Places, Apple Business Connect, vermittlerregister.info (verify entry; DIHK register is the authority, link to it), ProvenExpert (Domvesta), Gelbe Seiten, Das Oertliche, 11880, Yelp DE (low value), Handelsregister/Unternehmensregister if incorporated.
Industry/B2B: VDIV Deutschland and VDIV Niedersachsen-Bremen (Fördermitglied/Partner listing, event sponsoring, Fachartikel), IHK Oldenburg Firmenverzeichnis, Wirtschaftsförderung Oldenburg / Oldenburger Gründerportale, BVK or AfW/BDVM if memberships exist, wlw.de (Wer liefert was; B2B supplier listing, suitable), Kompass, Firmenwissen/Northdata (auto), Hausverwaltung portals (hausverwalter-vergleich, immobilienverwaltung.de), regional press (NWZ Wirtschaft), LinkedIn company page, Xing.
Priority is correct address/phone first; citations on a wrong NAP multiply the inconsistency.

## Not assessable
No Google Maps / local-pack data, GBP category/reviews/posts, Google-side review velocity, or paid citation tools (BrightLocal/Whitespark); directory presence was checked by search patterns only (Bing, Gelbe Seiten URL) and is inconclusive. Proximity (about 55% of ranking variance) is outside the site's control. B2B queries ("Gebäudeversicherung Hausverwaltung") are less local than B2C, so local pack gains are smaller than organic/service-page gains.

## Top actions
1 Unify address across site, ProvenExpert, bensiefkes.de (Critical). 2 Add area-served + Oldenburg text on homepage (Critical). 3 One primary phone and email (High). 4 Create/claim GBP as SAB, category Versicherungsmakler (High). 5 Separate Domvesta ProvenExpert profile with correct category (High). 6 301/cross-link bensiefkes.de (Medium). 7 Verify Domvesta legal entity/register data (Medium). 8 Directory + VDIV/IHK/wlw listings (Medium). 9 Publish hours/by-appointment (Low). 10 Review acquisition from Hausverwaltungen (Low).
