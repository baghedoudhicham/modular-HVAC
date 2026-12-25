# Atmos: homeowner-first service UX exploration
December 25, 2026. Design research and fictional prototype; no real contractor, AI provider, diagnostics, quotes, scheduling or customer data.

## Market signals (first-party sources, observed 2026-12-25)
- [Broccoli AI / YC](https://www.ycombinator.com/companies/broccoli-ai): AI answers calls, books jobs, routes emergencies, follows up; reports 800+ contractors and $25M funding. Provider-reported figures, not Atmos metrics. Adapt: capture homeowner context once, send structured request to a human.
- [Rezora / YC](https://www.ycombinator.com/companies/rezora-io): home-service voice intake with emergency routing. Adapt: urgent handoff and no inappropriate booking.
- [Elephant Energy](https://www.elephantenergy.com/how-it-works): initial estimate followed by home walkthrough, individualized proposal, install and ongoing support. Adapt: show decision stages without promising prices, sizing or rebates.
- [ServiceTitan Homh](https://help.servicetitan.com/v1/docs/homh-faq): consumer agent discovery and real-time booking based on actual service-area, technician and schedule information. Adapt: distinguish intent/request from confirmed appointment; no claim of actual integration here.
- [Avoca HVAC](https://www.avoca.ai/industries/hvac): availability-aware service booking and follow-up, operator feedback. Adapt: explicit unavailable and human-handoff states in a future integration.

## Product choice
The strongest portfolio direction is not a floating generic chatbot or a field-service dashboard. It is a homeowner-led comfort concierge that changes the interface and creates an editable next-step artifact. Keep the cinematic Atmos house, Cabinet Grotesk/Ranade, cream/slate, mint, apricot and restrained citron. One architectural scene, sparse copy, native controls, no arbitrary charts. No copied assets.

## Implemented first slice
Hero primary CTA leads to the existing Comfort Atlas. Select concern, affected area and timing; the illustration and guide change; a decision summary appears. Safety checkbox prioritizes an urgent external human handoff and hides the normal request actions. On normal routes, carry only allowlisted categorical values into the existing demo preview; user can edit before locally previewing. No credentials or free-text data in query, no requests sent. Without JS the service guides remain usable. Keep noindex.

## Next passes, after visual review
1. Simplify service directory into a scenario-led editorial layout and a recurring maintenance journey.
2. Add an estimate-planning flow for a heat pump or replacement: equipment context, goals, comparison questions; no sizing/price output without verified source.
3. Add a deliberately simulated technician capacity/appointment selection story only with clearly fictional fixture, separate request/quote/confirmed states, explicit human review, and no false booking.
4. Consider authenticated backend or real model only when a real business owns dispatch, safety instructions, pricing and availability. No need to introduce one in the portfolio version.

Acceptance: actual browser 1440/834/390/320, keyboard and no motion, selection and return/edit, urgent route never shows a request action, no real booking, full existing route/build checks. Keep main and PR12 unchanged until review.
