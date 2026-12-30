---
name: Domvesta
description: A calm cream page in orange and dark navy-violet with wide uppercase headlines, thin lines and a glowing energy orb
colors:
  cream: "#f6f0e6"
  soft-cream: "#faf6f0"
  peach-tint: "#f5e5d5"
  night-navy: "#191625"
  slate-grey: "#625f64"
  sand-line: "#d9d0c4"
  signal-orange: "#fa641b"
  orange-text: "#d75617"
  orange-on-dark: "#ffae7e"
  button-start: "#fc8546"
  button-end: "#de5718"
typography:
  display:
    fontFamily: "Archivo Variable, Arial, sans-serif"
    fontSize: "clamp(38px, 3.45vw, 52px)"
    fontWeight: 400
    lineHeight: 1.14
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Archivo Variable, Arial, sans-serif"
    fontSize: "clamp(30px, 2.8vw, 42px)"
    fontWeight: 400
    lineHeight: 1.14
    letterSpacing: "0.005em"
  title:
    fontFamily: "Archivo Variable, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.018em"
  body:
    fontFamily: "Schibsted Grotesk, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Archivo Variable, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 450
    letterSpacing: "0.12em"
rounded:
  note: "12px"
  panel: "14px"
  card: "16px"
  pill: "100px"
components:
  button:
    backgroundColor: "{colors.button-end}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "17px 29px"
  card:
    backgroundColor: "{colors.soft-cream}"
    textColor: "{colors.night-navy}"
    rounded: "{rounded.card}"
    padding: "32px 40px 36px"
  panel:
    backgroundColor: "{colors.soft-cream}"
    textColor: "{colors.night-navy}"
    rounded: "{rounded.panel}"
    padding: "30px"
  contact-band:
    backgroundColor: "{colors.night-navy}"
    textColor: "#ffffff"
---

# Design System: Domvesta

*As of 30.12.2026. Values are measured on the built pages. If this file and the site disagree, the site is right; update this file.*

## Overview

The site is calm and warm: a cream page, thin sand-colored lines, wide uppercase headlines and a lot of space. The one spectacular element is the energy orb, a wireframe sphere with a glowing orange core. Everything else stays quiet so that the texts and the two founders carry the trust.

The anti-reference is sterile corporate finance: cold blue-and-white broker templates with handshake stock photos.

**Key characteristics**
- Cream background, slightly lighter surfaces, 1px sand lines
- Archivo wide and uppercase for headlines, Schibsted Grotesk for reading
- Two-line headlines, the second line in orange
- Soft, tinted glow instead of hard shadows
- One design, two accents: orange for Hausverwaltungen, night navy with orange details for Gewerbe

Styles: `src/styles/site.css` (start page and audience pages). The legal pages and the 404 page carry their own styles in `src/layouts/LegalPage.astro` and `src/components/Nav.astro`, with the same palette.

## Colors

The brand palette (October 2026). The three main colors are orange, cream and night navy.

- **Cream** (#f6f0e6, `--paper`): page background everywhere.
- **Soft Cream** (#faf6f0, `--soft`): cards, panels and the portal example.
- **Peach Tint** (#f5e5d5, `--tint`): the band behind "So starten wir". On `/gewerbe/` the tint is #e9e4df.
- **Night Navy** (#191625, `--ink`): headlines, text, the contact band, and the buttons for Gewerbe.
- **Slate Grey** (#625f64, `--muted`): leads and supporting text (5.6:1 on Cream).
- **Sand Line** (#d9d0c4, `--line`): dividers and borders.
- **Signal Orange** (#fa641b, `--orange`): dots, icons, glow and small accents. Not for type on cream (2.7:1).
- **Orange Text** (#d75617, `--accent`): orange *type*, such as the second headline line. At 3.5:1 on Cream it is for large type only.
- **Orange on Dark** (#ffae7e): the highlighted headline line on the navy contact band.

**Three Colors Rule.** Orange, cream and night navy carry the brand; the rest supports. No other hues. In particular no blue: early blue values at the top of `site.css` are overridden further down and must not come back.

**Cream Page Rule.** The page background is always Cream, never pure white.

### The Gewerbe accent

`body[data-page="gewerbe"]` and `.card-commercial` switch the accent variables to night navy:

- Main buttons are navy (#262236 to #191625); the button in the contact band stays orange.
- The hero's second headline line is navy; section headlines keep orange.
- Icons, links and small details stay orange.

## Typography

**Archivo Variable** for headlines, labels, navigation and buttons, set wide (`font-variation-settings: "wdth" 110` to `120`). **Schibsted Grotesk** for all running text, weights 400 and 600.

| Role | Size | Style |
|---|---|---|
| Hero headline | about 35px on phones, 50px at 1440px | 400, uppercase, line height 1.14 |
| Section headline | 29px on phones, 40px at 1440px | 400, uppercase, line height 1.14 |
| Card and item title | 21–28px | 500, normal case |
| Lead | 17–18px | Schibsted Grotesk, Slate Grey |
| Body | 16px | line height 1.65 |
| Label (eyebrow) | 12–13px | 450, uppercase, 0.12em tracking |

**Two Lines Rule.** Section headlines have two short lines; the second is wrapped in `<em>` and colored, not italic.

**Light Headline Rule.** Uppercase headlines stay at weight 400. Their width gives them presence, not boldness.

**Brand Spelling.** Inside uppercase labels, wrap the name in `.brand-name` so that it stays "Domvesta".

## Layout

- Container: `min(1320px, 100% - 8vw)`, 20px side margins on phones.
- Section padding: 85px top and bottom on desktop, 62px on phones.
- Main breakpoints: 1100, 820 and 600px. Below 820px most grids become one column.
- Order on the audience pages: hero, benefit strip, early testimonial (Hausverwaltungen only), Vorteile, Portal, Ablauf, Strategie, Kundenstimmen (Hausverwaltungen only), Team, FAQ, Kontakt.
- The start page has only one task: choosing between the two audiences. No further sections there.

## Depth

Depth comes from lines, slightly lighter surfaces and soft tinted glow:

- **Button:** `0 8px 24px -10px` in the accent color at 50%, plus a fine light edge on the inside.
- **Portal example:** `0 25px 70px -30px` in orange at 22%.
- **Everything else:** no shadow, only a 1px Sand Line border or divider.

No hard offset shadows and no thick outlines; those belonged to an earlier design.

## Shapes

Buttons are pills (100px). Cards, photos and the portal example have 16px corners, price panels 14px. Step markers and the orb's rings are circles. Lists such as benefits and FAQ are not boxed; a line on top separates the items.

## Components

- **Button** (`.button`): pill with a gradient (#fc8546 to #de5718), white uppercase Archivo at 13px, at least 54px tall. Lifts by 2px on hover. One main button per section at most.
- **Text link** (`.text-link`): 14px with an orange underline, for secondary actions.
- **Audience card** (`.audience-card`, start page): line drawing, title, benefit, one sentence, button. The whole card is the link.
- **Benefits** (`.benefits`): three columns with icon, title and text under a Sand Line.
- **Portal example** (`.portal-demo`): tabs and fictional data, always labelled "Beispielansicht".
- **Price panels** (`.price-models`): two panels with schematic charts, always with the disclaimer.
- **Testimonial** (`.review`): the owners' original photo in its natural ratio, next to the quote.
- **FAQ** (`.faq-list`): native `<details>`, one line per question.
- **Contact band** (`.contact`): the only large dark surface, with a light version of the orb.
- **Energy orb** (`EnergyOrb.astro`): decorative and `aria-hidden`. It loads after the page has painted and pauses off screen. Without WebGL the CSS rings and glow remain.
- **Icons** (`icons.ts`): 48px grid, 1.6px strokes, `currentColor`.

## Do's and Don'ts

**Do**
- Use the CSS variables instead of new color values.
- Check both audience pages after every style change; they share components but not accents.
- Use real photos of the founders and customers.
- Respect `prefers-reduced-motion` and keep the visible focus outline.
- Write CSS that works in Chromium 80 (see `AGENTS.md`, Pitfalls).

**Don't**
- Introduce new colors, fonts or a white page background.
- Use bold uppercase headlines, italics as emphasis, hard shadows or thick borders.
- Add stock photos, handshakes, glass towers or emoji as icons.
- Animate more than the orb and small hover effects.
- Change approved texts while styling.
