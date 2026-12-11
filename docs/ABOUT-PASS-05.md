# Atmos · About page / Pass 05

A focused Astro migration of the fictional contractor's About page. The page no longer uses the decorative ring/numbered-values/empty team-photo placeholders in the previous string template. One architectural illustration, a short editorial principle, and clear links to existing service and local-only request-preview journeys replace that treatment.

- `AboutExperience.astro` owns the page structure.
- `AboutHouseStudy.astro` contains a static, accessible architectural SVG illustration; it contains no clinical/engineering measurements or implied provider claims.
- `brand.companyStory` retains the existing approval gate. A family or company biography appears **only** with both an explicit `approved: true` and nonblank first-party `origin` text. Nothing about founders, employees, clients, certifications, family ownership, business dates, service areas, performance, or customer results is fabricated.
- No CMS yet. Rendering real approved copy later only requires editing centralized content; the static Astro architecture remains.
- Reuse existing shared navigation, fictional-company disclosure ribbon, noindex and demo request workflow. No scripts or new dependencies added.

Checks: Node contracts; `astro check`; static build; Firebase output; hero-asset integrity; responsive no-overflow and screenshot QA at 1440 / 834 / 390 / 320 px; keyboard focus and reduced-motion. Actual hosted webfont load/screen-reader acceptance still require a browser test.

Design source note: the requested `design-distinct-web v0.4.0` was not found earlier; the available Library skill was v0.1.0, so this is not claimed as v0.4.0-compliant.
