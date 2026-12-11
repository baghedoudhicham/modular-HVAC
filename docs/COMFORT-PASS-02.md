# Atmos / Comfort section — Pass 02

**Section scope:** Home comfort selector only, with a bounded refinement of the existing hero parallax. Preserve remaining section markup, service routes, typography, navigation, branding, noindex and demo-only contact behavior.

## Changes
- Replaced a stack of generic setting-like options with four authored pictograms and tactile options; all four are native buttons with `aria-pressed` state.
- Added an illustrative four-room visualization whose warm/cool shading follows the selected homeowner concern. It is **not diagnostic telemetry**, a load calculation, or a claim about causes.
- Retained direct links from each selection to the corresponding guide and context-prefilled request preview. The form never sends a network request.
- Reduced hero parallax amplitude; it now activates only for hover-capable fine pointers. Scroll movement is subtle and stationary on touch and reduced-motion devices.
- Kept one SSR heading, descriptive choice text, and crawlable default guidance. No synthetic reviews, pricing, service area, licensing, or emergency-response claims.
- No stock photography or unnecessary new background assets; lightweight SVG reuses the atmospheric house language without repeating the hero illustration.

## Verification gate
- GitHub CI: Node contracts, Astro diagnostics, production build, Firebase 12-route output, all four committed hero assets.
- Browser: 1440/834/390/320px, buttons through keyboard and pointer, selection labels and route links, no overflow, correct contact query on each of four options, no JS/network data submission, reduced motion, 200% zoom.
- A real HVAC professional should review service terminology before turning this fictional portfolio into real contractor content.
