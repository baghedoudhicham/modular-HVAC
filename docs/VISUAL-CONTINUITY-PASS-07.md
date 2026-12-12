# Atmos — visual continuity audit / Pass 07

## Diagnosis from main at 3662987

The approved cinematic hero was followed by a separate plum manifesto, generic four-room diagram, two large illustrated seasonal room cards, six icon cards, three process steps, a coverage disclaimer section and another CTA. About and Areas each introduced unrelated illustrated houses. These sections were individually complete but lacked shared restraint and journey hierarchy.

## Approved correction

The dimensional cutaway house remains the signature image. Support sections use a coordinated three-surface vocabulary (paper, warm/cool service cards, and one plum process/CTA finish). No new stock, AI, 3D, or decorative SVG assets are introduced.

- Home now follows **hero → comfort choice → heating/cooling paths → service guides → visit steps → demo request**.
- Removed redundant home manifesto and coverage teaser. The service areas route stays discoverable in the global navigation and from the existing request guidance.
- Replaced large secondary room artworks with compact, text-led heating and cooling destinations; kept their real routes and safety language.
- Removed decorative arrows, unnecessary headings/labels and repeated service-directory navigation.
- About and Service Areas no longer display unrelated architectural illustrations. Their existing, factual text and link destinations remain.
- Added `src/styles/continuity.css` as a bounded, shared refinement layer. This is an intermediate step; the 86KB accumulated `global.css` should be consolidated in a separate maintenance pass after visual approval.

## Integrity

Do not modify Astro static generation, six guide routes, comfort selector JS, parallax/reduced-motion, service data, demo-only local preview, noindex, real-business content approval gates or existing CI-to-Firebase release authorization.

## Acceptance

- Run Node contracts, Astro typechecking, static build, Firebase/Pages checks.
- Compare exact static output on 1440/834/390/320px for overflow, hierarchy, section transitions, focus and reduced motion.
- Check homepage anchor, all seasonal/service/request links and the navigation to About/Areas.
- Validate real webfont loading on deployed page; do not claim this from fallback-font tests.
- Preserve business truth and avoid made-up service coverage/customer claims.
