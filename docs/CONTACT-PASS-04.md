# Atmos / Contact & quote-preview — Pass 04

## Outcome
The sample service/estimate request now completes its intended **local preview**: a real, semantic on-page summary of the selected service, type of help and observations, without submitting data. The confirmed four comfort routes and six service guides continue linking to `/contact/?service=…#request`.

## Architecture
- `src/components/ContactJourney.astro` owns the authored opening, safety/coverage context and responsive customer-journey layout.
- `src/components/RequestPreviewForm.astro` owns the accessible HTML form, options from centralized `services` and `requestIntents` records, local preview markup and no-JavaScript message.
- `src/scripts/request-preview.js` handles whitelist-only context preselection, fictional sample-fill, field validation and local-only preview. The navigation and house/comfort interactions remain in `interactions.js`.
- Legacy `contactPage()` HTML-string assembly is removed from `src/lib/templates.js`. No CMS or API is introduced.

## Privacy & honest claims
- No native form action; every control has no `name`; the preview button is `type="button"` and disabled until script initialization.
- No backend submission, fetch, local/session storage or analytics; text output is assigned with `textContent`, not unsafe HTML. Sample contact details are never echoed in the summary.
- `fill-sample` uses Alex Sample / alex@example.com / fictitious ZIP 00000. The visitor still must acknowledge the demo limitation.
- Real phone number, dispatch, emergency response, hours, availability, ZIP coverage, estimates and credentials are **not claimed**.

## Acceptance gates
1. `npm run check` and `npm run build`; inspect all 12 Astro routes, noindex and hero assets.
2. On real browser at 1440 / 834 / 390 / 320px: context from each comfort route and service detail, sample-fill, invalid-field focus, preview content, edit state, keyboard focus order and 200% zoom.
3. Check `prefers-reduced-motion`, contrast, autofill behavior and no outbound request on interactions.
4. Verify a real HVAC provider's contact, coverage, technical language and privacy workflow before ever enabling a live form.

The fictional company story remains unapproved; no family biography, founder date, customer reviews, or fabricated credentials were added. The light-CMS architecture stays data-first until editorial requirements justify an adapter.

### Browser QA and correction

The CI-generated static output was inspected in isolated Chromium at 1440, 834, 390 and 320 CSS px with the production CSS and bundled JavaScript. All four widths passed no-horizontal-overflow, focus-first-invalid, sample-fill, acknowledgment, preview/edit, and no non-GET network requests. Query-prefilled comfort routes passed for warm, cold, uneven and replacement. External Fontshare font loading was unavailable in the isolation harness; browser checks used system fallbacks. A content mismatch found during the QA (cooling observation shown for heating sample) was corrected by a service-specific fictional note map, and its contract test added. Native localhost navigation was blocked by the environment; the exact generated HTML/CSS/JS was loaded into an isolated document for functional checks. Final real-hosted-font and assistive-technology acceptance remains separate.
