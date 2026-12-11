# Atmos / Service Areas — Pass 06

A focused Astro rebuild of the fictional contractor's service-areas page. A ZIP checker with no genuine coverage data suggested functionality it could not deliver; it has been removed, along with the fake map/radar and placeholder labels.

- `AreasExperience.astro` owns the route: concise editorial hero, architectural scene, practical coverage considerations, direct paths to the six service guides and local-only request example.
- `NeighborhoodStudy.astro` is a static, original architectural illustration of homes and landscaping. It is explicitly **not a geographic map or coverage claim**.
- `brand.coverageApproved` defaults to false. A service-area list can render **only** when the business is no longer a demo and a verified approved list is present; no unapproved city or ZIP records are invented.
- The obsolete ZIP checker and related JavaScript are removed instead of accepting addresses that cannot be checked.
- No CMS, new JavaScript dependency, browser network request, real booking or service coverage is introduced.

Checks: Node contracts, Astro diagnostics, static build, Firebase output, hero-asset verification, responsive Chromium at 1440/834/390/320px, keyboard focus and reduced-motion. Fontshare live face loading and screen-reader acceptance remain separate.
