# Atmos / Pass 08 — comfort atlas

The approved cinematic hero remains untouched. The first section beneath it is now a single branded interaction instead of four button cards, a generic outline-house SVG and a result widget.

- Uses the **same original rendered house artwork** as the hero, closely cropped into an interior-oriented architectural study, with state-specific atmospheric colors. No AI-generated diagrams, sensor readings, location claims or additional images.
- Four full-width typographic rows are native `button` elements, with an always-visible active state and `aria-pressed`. The existing client-side route logic still changes the service description and both destinations; no server or tracking call.
- Information architecture: one heading, one question, one result; the CTA goes to the existing guide and the secondary link preserves the context-prefilled **demo-only** request flow.
- Reduced-motion users see instant still-state changes; compact mobile layout is explicit at 760 and 410 CSS pixels.
- No new dependencies, CMS, content claims or hero/parallax edits.

## Visual acceptance
Compare the actual rendered section at 1440 / 834 / 390 / 320 CSS px. Verify the staged artwork does not overpower the copy, all four pressed states and links work, no horizontal overflow, and reduced-motion behavior. Preview with fallback fonts is not a substitute for checking loaded Fontshare.
Do **not** merge or deploy this design iteration until visual acceptance. Later routes and sections should follow this house-derived art direction; do not perform another global minimalism pass.
