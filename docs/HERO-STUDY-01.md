# Atmos — cinematic hero / section pass 01

This is a **hero-only redesign**, using the approved December 10 illustration direction. The next sections are not redesigned.

## Source, scope, and brand
- Brand: fictional US residential HVAC business example. No real phone, licensed provider, pricing, review, coverage, quote, dispatch, or service guarantees.
- Keep the existing house-and-airflow **logo symbol**, with slightly more balanced strokes and a simplified wordmark.
- 3 composited illustrations, generated as transparent PNG and optimized to WebP with alpha: `atmos-house.webp`, `atmos-atmosphere.webp`, `atmos-garden.webp`; mobile house variant `atmos-house-mobile.webp`.
- All four files belong in `public/hero/`. The generated source PNGs are preserved in the local project handoff.
- **Asset integration complete:** All four optimized WebP files are committed under `public/hero/` and verified against original binary Git object hashes. The illustrated SVG remains available as a graceful fallback when images cannot load.

## Interaction and performance
- Small pointer and scroll depth offsets are bounded to less than 20 pixels. No looping animation and no animation when reduced motion is requested.
- Only one requestAnimationFrame can be scheduled at once. Scroll listeners are passive.
- House is a conceptual asset; illustration is **not a system schematic, system measurement, or live telemetry**.
- Hero images carry fixed dimensions, and the scene has an explicit responsive height to avoid cumulative layout shifts.
- Modern WebP with alpha minimizes download size while source PNG remains editable. Hero house prioritized, other layers low priority.

## UX and technical SEO / AEO / GEO
- One descriptive server-rendered H1, concise descriptive body copy, and direct working links to services and the demo-only intake.
- Fictional-site disclosure visible, plus existing noindex meta and X-Robots-Tag. Do not create LocalBusiness markup with invented business fields.
- The image group is represented by a single descriptive figure label, and each decorative layer has empty alternative text.
- Preserve keyboard navigation, skip link, focus visibility, reduced-motion and static document readability.
- Keep explanatory content crawlable in the HTML; no hidden AI-answer text, answer-engine tricks, or false provenance.

## Visual acceptance gate
Check the **real layered images** at 1440, 834, 390 and 320px. Watch header/wordmark fit, hero headline wrapping, clipping, CTA reachability, image edge masking, 200% zoom, keyboard, and hover/reduced-motion. No new Firebase deployment is authorized by this PR.

## Release safety gate

The manual Firebase workflow now runs `scripts/verify-hero-assets.mjs` before deploying. All four binary assets are now committed. The quality workflow and manual Firebase deploy validate each WebP source and confirm the Astro build contains identical image files before publishing.
