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
