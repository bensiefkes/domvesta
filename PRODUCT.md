# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences since November 2026, each with its own page:

- **Hausverwaltungen** (property management companies): owners and managing staff who juggle many Versorger and contract documents across their Liegenschaften.
- **Gewerbe / Mittelstand**: businesses with one or several Standorte for whom energy is a major cost.

They arrive via referral or the founders' outreach. Secondary audience: the founders' existing network checking credibility.

## Product Purpose

Domvesta is a two-person energy brokerage (Strom & Gas). It bundles the demand of many customers to negotiate better conditions, gives them a digital Lieferstellenportal and stays their personal contact towards the Versorger. **Insurance is no longer offered (customer decision, November 2026): nothing on the site may mention Versicherungen.** The site's job is to earn trust and convert visitors into booked Erstgespräche via Calendly.

## Positioning

"Strom und Gas zu Bündelkonditionen." Hausverwaltungen: "Energie bündeln. Verwaltung entlasten." Gewerbe: "Bündelkonditionen für den Mittelstand." Bundled purchasing power, one portal, two named contacts.

## Operating Context

- Client project: the site is built freelance for the founders (repo "joshua"); copy and structure went through client feedback rounds in July 2026 (docs/feedback.md, comments in src/data/site.ts).
- Content sources of truth: docs/copy.md (Wer wir sind, Ablauf) and docs/copy_v2.md (Hero, Was wir machen). Copy is client-approved wording — do not rewrite it silently.
- A desktop PDF export (scripts/export-pdf.mjs → pdf/Domvesta-Website-Desktop.pdf) exists for client review rounds.
- Site structure (November 2026, after the customer's own preview site): `/` lets the visitor pick an audience; `/hausverwaltungen/` and `/gewerbe/` share one template (src/components/AudiencePage.astro, texts in src/data/audiences.ts, styles in src/styles/site.css); plus Impressum and Datenschutz. The Impressum lists the two owners as "Energiemakler"; the § 34d insurance-broker details were removed in November 2026.

## Capabilities and Constraints

- Astro 7 + Tailwind CSS 4 static site, no backend. Contact form posts to a configurable endpoint (site.contactEndpoint, e.g. Formspree); empty endpoint = demo mode.
- Video is self-hosted (public/video/) deliberately — no third-party embed, to avoid Datenschutz issues.
- All content and configuration is centralized in src/data/site.ts; the brand name is a single field there.
- Placeholders (marked PLATZHALTER in site.ts): real email, phone, Calendly URL, contact endpoint, video file + poster. **The client will deliver all of these — never invent substitutes or fabricate contact data.**
- Language: German, formal "Sie" address throughout.

## Brand Commitments

- Name: **Domvesta** — confirmed final (July 2026). Logo: public/logo.png. Claim: "Strom & Gas. Gemeinsam mehr erreichen."
- Founders appear by name: Joshua de Buhr and Ben Siefkes, both "Ihr Ansprechpartner bei Domvesta". Team photo: public/team.webp.
- Voice: direct, entlastend, lightly playful ("Alter Verwalter, ist das einfach!", "Verwalten war gestern."), but professional — the audience is B2B.
- Fonts in use: Instrument Serif + Schibsted Grotesk (via Fontsource).

## Evidence on Hand

- Real ProvenExpert rating: 4,9/5 from 55+ reviews (https://www.provenexpert.com/ben-siefkes-finanz-und-versicherungsmakler/) — the only third-party proof; it belongs to Ben Siefkes' existing broker profile.
- Real legal/contact data for the Impressum from bensiefkes.de (Raiffeisenstraße 23, 26122 Oldenburg).
- Two real testimonials supplied by the client (October 2026): Carlo Kuhnert (Kuhnert Immobilien) and BKM Immobilienverwaltung, shown in the Kundenstimmen section. No case studies, client counts, or savings figures exist — do not fabricate any, and add testimonials only when the client supplies them.

## Product Principles

1. **Convert to conversation, not to purchase** — every section should lower the threshold to booking the Erstgespräch; the site sells a first call, not a contract.
2. **Trust through real people** — two named founders with verifiable credentials are the product; keep them visible and never replace them with generic corporate imagery.
3. **Entlastung is the message and the experience** — the site must feel as effortless and organized as the service it promises; clutter contradicts the pitch.
4. **Only real proof** — ProvenExpert rating, named partners, real credentials and client-supplied testimonials only; missing case studies or figures are a fact to respect, not a gap to fill.
5. **Client-approved copy is load-bearing** — wording survived client feedback rounds; propose copy changes explicitly, never rewrite silently.
