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

## Rendered QA findings and refinement

Inspected the exact generated Astro HTML/CSS/JS with its four original WebP assets in isolated Chromium at 1440, 834, 390, and 320 CSS px. One shared pale panel created by an older `selector-interface` class was visually distracting, so the workbench now renders as an open editorial index with **only one intentionally bounded house stage**. The art crop was tightened to show architectural details instead of repeating the full hero composition. Mobile uses a lighter crop for legibility. The long fourth selection is shortened to “Considering replacement.”

Functional clicks exercised Cold → heating, Uneven → heating/cooling guide and the preselected request URLs. No horizontal overflow or page-script errors were observed. Reduced-motion was used for the screenshots; the layout does not require animation. The exact in-browser test used an isolated HTML document containing production CSS/JS and inline asset bytes because localhost navigation was unavailable. Fontshare faces were not loaded; typography needs a hosted-font check before merge.
