# Atmos · About page / Pass 05

A focused Astro migration of the fictional contractor's About page. The page no longer uses the decorative ring/numbered-values/empty team-photo placeholders in the previous string template. One architectural illustration, a short editorial principle, and clear links to existing service and local-only request-preview journeys replace that treatment.

- `AboutExperience.astro` owns the page structure.
- `AboutHouseStudy.astro` contains a static, accessible architectural SVG illustration; it contains no clinical/engineering measurements or implied provider claims.
- `brand.companyStory` retains the existing approval gate. A family or company biography appears **only** with both an explicit `approved: true` and nonblank first-party `origin` text. Nothing about founders, employees, clients, certifications, family ownership, business dates, service areas, performance, or customer results is fabricated.
- No CMS yet. Rendering real approved copy later only requires editing centralized content; the static Astro architecture remains.
- Reuse existing shared navigation, fictional-company disclosure ribbon, noindex and demo request workflow. No scripts or new dependencies added.

Checks: Node contracts; `astro check`; static build; Firebase output; hero-asset integrity; responsive no-overflow and screenshot QA at 1440 / 834 / 390 / 320 px; keyboard focus and reduced-motion. Actual hosted webfont load/screen-reader acceptance still require a browser test.

Design source note: the requested `design-distinct-web v0.4.0` was not found earlier; the available Library skill was v0.1.0, so this is not claimed as v0.4.0-compliant.

## Verified build and targeted visual QA

- PR commit `87d067e5d217eba4e78055c7f449cbb483f58519`, [Astro quality run](https://github.com/baghedoudhicham/modular-HVAC/actions/runs/48850427949): **39/39 tests**, zero Astro errors/warnings, all 12 static routes generated, Firebase output + hero assets + Pages compatibility verified.
- Extracted exact CI-generated `about/index.html` and `_astro/about.*.css` and rendered them in isolated Chromium using inlined production CSS at **1440, 834, 390 and 320 CSS px**, with `prefers-reduced-motion: reduce`.
- At every width: document scroll width matches the viewport; the page has exactly one main H1; the About SVG is present; services and request-preview links point to their correct routes; the unapproved story is not rendered; no browser page errors were reported for the static document.
- Screenshots were inspected for desktop and mobile. The image retains architectural detail without extra UI labels; headings remain legible and the responsive sections stack correctly.
- Limitations: direct `localhost` navigation was blocked by the browser environment. The static render therefore used `page.set_content` with CSS from the exact build; external Fontshare faces and JS navigation were not verified. Full screen-reader, browser-zoom and hosted-font checks remain acceptance items.
- No PR deployment occurred prior to merge.
