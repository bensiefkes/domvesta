# Schema / Structured Data Audit: domvesta.de

Score: 5/100 (no structured data on any page)

## Detection
| Page | JSON-LD | Microdata | RDFa | Notes |
|---|---|---|---|---|
| / | none | none | none | has canonical + meta description (index.astro l.219-222) |
| /impressum/ | none | none | none | `noindex, follow` in LegalPage.astro, so schema is not needed |
| /datenschutz/ | none | none | none | same layout, noindex |

grep of `src/` for `ld+json`, `itemtype`, `typeof=` returned nothing. Nothing to validate; the findings are all gaps.

## Findings
| Sev | Finding |
|---|---|
| High | No Organization/LocalBusiness entity. No machine-readable NAP, founders, sameAs (Instagram, ProvenExpert), or § 34d registration. Biggest local/entity-SEO gap. |
| Medium | No WebSite node and no `@id` graph linking entities. |
| Medium | No Person entities for Ben Siefkes and Joshua de Buhr, although the team section is on the page (`founders` in site.ts). |
| Low | No Service/OfferCatalog describing Strom & Gas, Versicherungen, Rahmenverträge. |
| Info | FAQ section exists: do NOT add FAQPage. Google retired FAQ rich results for all sites on 2026-05-07, so there is no SERP benefit, and AI/GEO benefit is unconfirmed. Keep it as visible HTML only. |
| Info | Testimonials: do NOT mark up as Review/AggregateRating on the business's own entity. Self-serving reviews on a LocalBusiness/Organization are not eligible for review snippets. Only the ProvenExpert profile is third-party (use it via sameAs). |
| Info | Legal pages are noindex: emit no schema there (optionally a minimal WebPage; not needed). |
| Info | BreadcrumbList is pointless on a one-page site. |

## Type choice
`InsuranceAgency` (subtype of FinancialService > LocalBusiness). It fits best because the firm is a registered § 34d GewO insurance broker, and it is the most specific schema.org type available. There is no energy-broker type. Energy brokerage is covered through `makesOffer`/`hasOfferCatalog` and `knowsAbout`. `ProfessionalService` would be vaguer. Rich results for the type: none guaranteed, but the markup feeds the Knowledge Graph and local entity understanding.

Notes on choices:
- Not included, because they are not in the source: geo coordinates, opening hours, logo URL, priceRange. Add them only if verified. A logo can be added as `"logo": "https://domvesta.de/<verified-path>.png"` (check which file exists in /public).
- Two phone numbers: site contact (0176 ...) and Impressum/WhatsApp (0172 ...), both given as contactPoint.
- areaServed: the audit context only gives Oldenburg. Confirm actual reach (the Hausverwaltungen service may be nationwide) and adjust. The default below is Oldenburg plus Germany as a hedge; remove Germany if the service is regional.
- The § 34d registration is exposed through `identifier` (PropertyValue), which is safe. Verify it in the IHK/DIHK register before publishing.
- Impressum says "Beraten durch Frank Willers": do not model him as staff.

## Recommended JSON-LD (homepage only, one @graph)
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "InsuranceAgency",
      "@id": "https://domvesta.de/#organization",
      "name": "Domvesta",
      "alternateName": "Domvesta Energie- und Versicherungsmakler",
      "description": "Energie- und Versicherungsmakler aus Oldenburg mit Fokus auf Hausverwaltungen: Strom, Gas, Rahmenverträge, Wohngebäude- und Grundbesitzerhaftpflicht sowie Gewerbeversicherungen.",
      "url": "https://domvesta.de/",
      "email": "info@domvesta.de",
      "telephone": "+49 176 45179132",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Hermann-Allmers-Weg 3",
        "postalCode": "26122",
        "addressLocality": "Oldenburg",
        "addressCountry": "DE"
      },
      "areaServed": [
        { "@type": "City", "name": "Oldenburg" },
        { "@type": "Country", "name": "Deutschland" }
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "customer service",
          "telephone": "+49 176 45179132",
          "email": "info@domvesta.de",
          "availableLanguage": "de"
        },
        {
          "@type": "ContactPoint",
          "contactType": "customer service",
          "telephone": "+49 172 7856681",
          "description": "Erreichbar auch per WhatsApp",
          "availableLanguage": "de"
        }
      ],
      "identifier": {
        "@type": "PropertyValue",
        "name": "Registrierung nach § 34d GewO (IHK Oldenburg)",
        "propertyID": "Vermittlerregister",
        "value": "D-G6CT-WLA1I-16"
      },
      "founder": [
        { "@id": "https://domvesta.de/#ben-siefkes" },
        { "@id": "https://domvesta.de/#joshua-de-buhr" }
      ],
      "knowsAbout": ["Strom", "Gas", "Versicherungsrahmenverträge", "Hausverwaltungen", "Wohngebäudeversicherung", "Grundbesitzerhaftpflicht", "Gewerbeversicherung"],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Leistungen",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Strom- und Gasvermittlung", "serviceType": "Energievermittlung" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Versicherungsvermittlung und Rahmenverträge", "serviceType": "Versicherungsmakler" } }
        ]
      },
      "sameAs": [
        "https://www.instagram.com/domvesta.de/",
        "https://www.provenexpert.com/de-de/ben-siefkes-finanz-und-versicherungsmakler/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://domvesta.de/#website",
      "url": "https://domvesta.de/",
      "name": "Domvesta",
      "inLanguage": "de-DE",
      "publisher": { "@id": "https://domvesta.de/#organization" }
    },
    {
      "@type": "Person",
      "@id": "https://domvesta.de/#ben-siefkes",
      "name": "Ben Siefkes",
      "jobTitle": "Versicherungen & Rahmenverträge",
      "worksFor": { "@id": "https://domvesta.de/#organization" },
      "knowsAbout": ["Hausverwaltungen", "Rahmenverträge", "Wohngebäudeversicherung", "Grundbesitzerhaftpflicht", "Gewerbeversicherung"],
      "sameAs": ["https://www.provenexpert.com/de-de/ben-siefkes-finanz-und-versicherungsmakler/"]
    },
    {
      "@type": "Person",
      "@id": "https://domvesta.de/#joshua-de-buhr",
      "name": "Joshua de Buhr",
      "jobTitle": "Strom, Gas & Energieprojekte",
      "worksFor": { "@id": "https://domvesta.de/#organization" },
      "knowsAbout": ["Strom", "Gas", "Energieverträge", "Photovoltaik", "Wärmepumpen"]
    }
  ]
}
```
Caveat: the ProvenExpert URL is Ben's personal profile, so it is attached to both the organization and Ben. If it is really the company's profile, keep it only on the organization.

## Astro implementation
1. Add to `src/data/site.ts`: `export const siteUrl = "https://domvesta.de";` and a `buildSchema()` function (or a `src/data/schema.ts`) that reads `mail`, `phone`, `whatsapp`, `instagram`, `legal` (street, city, owners) and `founders` (name, role). Derive E.164 phones from `phone.href` and `legal.phoneHref` rather than hardcoding. Derive the person `@id` from a slug of `name`.
2. Create `src/components/JsonLd.astro`:
```astro
---
const { data } = Astro.props;
---
<script type="application/ld+json" set:html={JSON.stringify(data).replace(/</g, "\\u003c")} />
```
3. In `src/pages/index.astro`, inside `<head>` next to the canonical: `<JsonLd data={buildSchema()} />`. Do not add it to LegalPage.astro (noindex).
4. Keep the markup in sync with visible content (founder roles, address). Update `site.ts` once and both the page and the schema follow.
5. Validate after deploy with the Rich Results Test (it will report no eligible rich result for InsuranceAgency, which is expected) and validator.schema.org.

## Explicitly not recommended
HowTo (removed), FAQPage (retired 2026-05-07), self-hosted Review/AggregateRating on the Organization, BreadcrumbList, SpecialAnnouncement.
