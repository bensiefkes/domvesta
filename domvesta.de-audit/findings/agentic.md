# Agent readiness: domvesta.de (checked 2026-10-30)

## Scores
- Lighthouse Agentic Browsing: not measurable. PSI returned HTTP 429 (daily quota, no API key) on both mobile and desktop. Fraction unavailable; rerun after configuring a Google API key.
- Agent-UX heuristic: 100/100, status complete (672 a11y nodes, 20 interactive, 20 links, 0 unnamed interactive, 0 div-onclick widgets, 31 landmarks). Separate from Lighthouse.
- Server rendering: pass, 938 words without JS.
- Unknown URLs return a real 404.

## Findings
- P1 (policy gap): robots.txt returns 404. No AI-agent policy and no Content-Signal (draft, checked 2026-09-23). Everything is allowed by default. Fix: add public/robots.txt with explicit groups. Training, search and user-triggered access are separate lines, see below. Also add a Sitemap line.
- P2: /llms.txt is 404. Lighthouse drops the audit from the fraction, so it is not a defect. A valid file would add one counted audit, and no major consumer is confirmed to use it. Optional, low effort: public/llms.txt with an H1, a ">" summary and links to the booking, Impressum and Datenschutz pages.
- P2: The booking CTA is not a role=button. The "Erstgespräch vereinbaren" links (index.astro lines 247, 511, 561, 640) are `<a>` elements to an external Calendly URL (src/data/site.ts line 34), opening in a new tab via target=_blank. Agents find them by role=link and name, which is fine. Calendly is a third-party app, so completing the booking is outside the site's control. Optional: add a visible "(öffnet Calendly)" hint or aria-label so an agent knows it leaves the site.
- P3 (verified, no hijack): custom scroll JS affects only `[data-goto]` links, which exist only for "top" (progress 0) and "leistungen" (progress 1) (Nav.astro lines 22-25; handler at index.astro ~line 782). Those links keep a real href (`#top`, `#leistungen`). Agents that read hrefs or the a11y tree are unaffected. Agents that click get a smooth scroll to the pinned timeline. All other anchors (`#strom-gas`, `#versicherungen`, `#team`, `#faq`, `#kontakt`) use native anchor jumps. Residual risk: with JS off, `#leistungen` lands on the hero, because the cards sit in the pinned stage. Content stays in the DOM, so this is cosmetic. `prefers-reduced-motion` is honored.
- P3: Contact options are discoverable by name. They include aria-labelled links "WhatsApp: ..." and "Anrufen: ..." (Nav.astro lines 63-71), a mailto link, and the Instagram link. Decorative canvas and counters are aria-hidden, so the WebGL hero adds no noise. The burger button has aria-expanded, aria-controls and a dynamic label. The WhatsApp link is duplicated (`.wa` and `.call`), which is harmless.

## Access policy (recommended robots.txt, for a lead-gen brochure site)
- Training (GPTBot, Google-Extended, CCBot, ClaudeBot, Applebot-Extended): owner decision. A public sales site has little to protect, so allow or block by preference. Declare it either way.
- Search (OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot): allow. This is the discovery path for a broker.
- User-triggered (ChatGPT-User, Claude-User, Perplexity-User): allow. These fetch on behalf of a person.
- Current state: nothing declared (404), so all three are implicitly allowed.

## Standards status (checked 2026-09-23 per vendor-matrix)
- WebMCP: W3C Community Group draft, not a standard. 0 registerTool calls, 0 forms. Not worth doing: the site has no forms and the only transaction is an external Calendly link.
- ai-catalog.json, agent-card, API catalog, OAuth metadata: all 404. Not applicable or draft. Skip.
- Markdown delivery: no .md sibling, no negotiation. GitHub Pages cannot do content negotiation. Absence is an opportunity, not a defect.
- Content-Signal: draft, optional, and it can only be set in robots.txt here (no custom headers on GitHub Pages).

## Recommendations (in order)
1. Add /Users/ndiekmann/code/freelancing/joshua/public/robots.txt (policy plus Sitemap).
2. Rerun lighthouse_agentic.py with an API key to get the X/N fraction.
3. Optionally add public/llms.txt.
4. Skip WebMCP and ai-catalog.json.
