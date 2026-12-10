# Atmos / visual system acceptance

## Evidence and scope

Reviewed the user-supplied deployed homepage screenshot (December 10, 2026) and the current Astro source. The existing original house section is the visual anchor. No new photographic or generated assets were needed for this focused pass. No claims about actual licensed HVAC service, pricing, emergency response, coverage, performance or customer reviews have been added.

## Concrete issues addressed

- The homepage sections were technically named as Astro components but mostly forwarded large string templates with `set:html`. Each homepage section now owns semantic Astro markup. Small pure SVG motifs remain in `src/lib/visuals.js`, while central content records remain in `src/lib/content.js`.
- Repeated numbered overlines, chart-like pseudo-telemetry, circular decorative sketches and unverified map rings competed with actual service information. The home now uses sparse content labels only where useful, with a concise coverage note.
- Uniform six-up pastel cards obscured choice hierarchy. The two entry services (heating/cooling) now take primary space, followed by four compact modules. The same typed `ServiceCard` composes home and service directory.
- Generic copy ("No mystery in the middle", "Comfort starts close to home", "without the guesswork" on every service) made the identity interchangeable. New copy names concrete homeowner concerns and keeps company claims unverified.
- The `/services/` page now uses shared cards and the original house SVG instead of duplicating a generic service-grid template and abstract decoration.

## Module contract

- **Sections:** `Hero`, `ComfortStatement`, `ComfortSelector`, `SeasonalGuide`, `ServiceOverview`, `VisitProcess`, `AreasTeaser`, `FinalCTA` are native Astro compositions.
- **Primitives:** `ui/SectionLabel` and `ui/ServiceCard`. Keep label text informative and use the featured service-card variant only when there is an evidenced reason for hierarchy.
- **Data:** service slugs, descriptions, symptoms, safe steps and individual service-page headlines live in `content.js`. The `Service` TypeScript interface represents the reused record. Do not invent ZIP records, credentials, claims or reviews.
- **Interactions:** house mode, concern selector, and local-only intake stay in `interactions.js`. They must remain keyboard operable and reduced-motion compatible.
- **Styles:** use shared tokens and `*-editorial` section variants in `global.css`; no random shadows, category badges, decorative arrows or extra accent colors.

## Manual acceptance before publishing

1. Inspect generated Astro pages (not source-template approximations) at 1440, 834, 390 and 320 px.
2. Verify heading wraps, equal-height card behavior, legible 320 px labels, mobile menu, focus order and Escape, keyboard selector, the house mode switch and reduced-motion.
3. Walk `Home → concern → service guide → preselected contact preview`; verify example-only disclosure and that form data never travels over the network.
4. Verify individual service technical copy with a knowledgeable US HVAC reviewer before presenting the concept as practical guidance.
5. Capture real screenshots of the final page for the portfolio case study. Approve visually before triggering the manual Firebase Hosting workflow.

No deployment is performed by CI, PR checks or these changes. All real contractor details remain unverified.

## Conceptual house graphic

The airflow cutaway remains the primary authored asset. A nonfunctional scale bar and simulated sensor LED were removed so the visual cannot be mistaken for live readings. The mode is still a labeled heating/cooling illustration, and the diagram retains useful room and equipment annotations.

## Reusable service-page route

The six `/services/[slug]/` routes now render `src/components/ServiceDetail.astro` from the same service records used by `ui/ServiceCard`. Symptom observations, professional visit illustrations, safe homeowner checks, and contextual demo-intake URLs are reused without string-template assembly. The Firebase output verifier checks each rendered page and its service-specific request context.
