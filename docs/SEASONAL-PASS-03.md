# Atmos / section pass 03 — heating and cooling

## Intent
After a homeowner selects a concern, give two visually distinct but truthful service entry points. This is a portfolio prototype of a fictional U.S. contractor, not an operating company or a guarantee of service.

## Implementation
- Native Astro `SeasonalGuide` composition and reusable `SeasonPathCard` variant backed by two records in `content.js`.
- Two original SVG room studies with purposeful warm/cool airflow as **illustrative art**, not measured air velocity, a technical schematic or an equipment diagnosis.
- One clear primary route per card: `/services/heating/` and `/services/cooling/`. The service details lead to the unchanged contextual demo-only intake.
- Distinct art direction, readable copy, purposeful hover/focus treatment and a reduced-motion static state. No unnecessary badges, technical telemetry, invented claims or nested links.
- Respects existing CSS type/spacing tokens and keeps the rest of the site untouched.

## Authentic company story boundary
The project brief and approved content describe Atmos as **fictional**. No family-owned history, founder, operating year, team, verified photos or customer testimonials were provided. `brand.companyStory` now reserves structured, approval-gated fields. Do not render an invented narrative on the About page.

## Design and review gates
The accessible Library copy of `design-distinct-web` is **v0.1.0**, not the requested v0.4.0. The changes were evaluated using its available intent, information architecture, art direction, responsive, accessibility, interaction and anti-generic criteria, plus the existing Atmos acceptance spec. Do not call this a v0.4.0 certification.

- Build: `npm run check`, `npm run build`, 12 route verification, hero image checks.
- Browser: 1440 / 834 / 390 / 320px and 200% zoom; no horizontal scroll; link targets; image scaling; focus ring and reduced-motion behavior.
- SEO/GEO/AEO: server-rendered descriptive heading, accurate crawlable body copy and real service URLs; retain `noindex` while fictional and never add unverified LocalBusiness JSON-LD.
- Defer family-story publication, review claims, service areas, phone/booking and CMS connection until first-party evidence is approved.

## Pass 03 verified evidence
- GitHub Actions build for commit `ce042bd2eff6331b43b20d62ecd8a4565e7eaf81`, run https://github.com/baghedoudhicham/modular-HVAC/actions/runs/48826336273: **35/35 Node tests, 0 Astro errors/warnings, 12 generated pages, Firebase and Pages output verification passed**.
- Inspected the **exact CI-generated static HTML + CSS** in isolated Chromium at 1440, 834, 390, and 320 CSS pixels. At every width: both authored SVGs present, correct heating/cooling guide URLs, no document horizontal overflow, no script errors, no headline content overflow, and cards keyboard-focusable.
- Tested reduced motion on all four widths: hover transforms remain disabled.
- No external Fontshare requests were permitted in the isolated renderer; type loaded through local fallbacks, so hosted-font wrapping still needs live browser verification.
- Section-element screenshots can show a fixed skip link as a stitching artifact. A separate viewport check confirmed the real skip link stays offscreen unless focused (`top: -90px`, not active).
- No new customer evidence, family history, prices or appointments were invented. No PR deployment.
