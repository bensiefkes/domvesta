# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, each with its own page:

- **Hausverwaltungen** (property management companies): owners and managing staff who juggle many Versorger and contract documents across their Liegenschaften.
- **Gewerbe / Mittelstand**: businesses with one or several Standorte for whom energy is a major cost.

They arrive via referral or the founders' outreach. Secondary audience: the founders' existing network checking credibility.

## Product Purpose

Domvesta is a two-person energy brokerage (Strom & Gas). It bundles the demand of many customers to negotiate better conditions, gives them a digital Lieferstellenportal and stays their personal contact towards the Versorger. **Insurance is no longer offered (since November 2026): nothing on the site may mention Versicherungen.** The site's job is to earn trust and convert visitors into booked Erstgespräche via Calendly.

How it works commercially, as stated on the site: the consultation is free for customers; Domvesta receives a commission from the energy supplier after a successful placement. Hausverwaltungen can receive an Aufwandsentschädigung for agreed cooperation, with written terms. Supply and portal are provided by the respective Versorgungspartner. Savings are never guaranteed.

## Positioning

"Strom und Gas zu Bündelkonditionen." Hausverwaltungen: "Energie bündeln. Verwaltung entlasten." Gewerbe: "Bündelkonditionen für den Mittelstand." Bundled purchasing power, one portal, two named contacts.

## Operating Context

- Structure: `/` lets the visitor pick an audience; `/hausverwaltungen/` and `/gewerbe/` share one template; plus Impressum, Datenschutz and a 404 page. It follows the owners' own preview site from November 2026.
- The texts in the code are the source of truth: `src/data/audiences.ts` (per audience), `src/components/AudiencePage.astro` (shared), `src/pages/index.astro` (start page). They are approved by the owners; do not rewrite them silently.
- Contact details and Impressum data: `src/data/site.ts`. The Impressum lists the two owners as "Energiemakler".

## Capabilities and Constraints

- Astro 7 static site with plain CSS, hosted on GitHub Pages. No backend, no contact form, no CMS.
- Contact runs through Calendly (new tab), email, phone and WhatsApp. These are links only; nothing third-party is embedded.
- Fonts and images are self-hosted to avoid Datenschutz issues.
- The portal on the audience pages is a clickable example with fictional data, labelled "Beispielansicht". It is not the real portal.
- The price charts are schematic scenarios, not market data, and are labelled as such.
- Must work on old browsers of TV and meeting-room displays (Chromium 80+).
- Language: German, formal "Sie" address throughout.

## Brand Commitments

- Name: **Domvesta**. Logo: `public/logo.svg`, in pages `src/components/Mark.astro`. Claim: "Strom & Gas. Gemeinsam mehr erreichen."
- Founders appear by name: Joshua de Buhr and Ben Siefkes, both "Ihr Ansprechpartner bei Domvesta". Team photo: `public/team.webp`.
- Voice: direct, entlastend, concrete. Short sentences from the customer's everyday work, open about limits and risks. Professional, because the audience is B2B.
- Fonts: Archivo (headlines, labels, buttons) and Schibsted Grotesk (text), via Fontsource.

## Evidence on Hand

- Two real testimonials supplied by the owners (October 2026): Carlo Kuhnert (Kuhnert Immobilien) and BKM Immobilienverwaltung. Both come from property management, so they appear only on `/hausverwaltungen/`.
- No case studies, customer counts or savings figures exist. Do not fabricate any; add testimonials only when the owners supply them.
- Review profiles from the founders' earlier insurance work are not proof for Domvesta's energy business and are not used on the site.

## Product Principles

1. **Convert to conversation, not to purchase**: every section should lower the threshold to booking the Erstgespräch; the site sells a first call, not a contract.
2. **Trust through real people**: two named founders are the product; keep them visible and never replace them with generic corporate imagery.
3. **Entlastung is the message and the experience**: the site must feel as effortless and organized as the service it promises; clutter contradicts the pitch.
4. **Only real proof**: missing case studies or figures are a fact to respect, not a gap to fill. Limits and risks are stated openly.
5. **Approved copy is load-bearing**: propose copy changes explicitly, never rewrite silently.
