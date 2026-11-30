# Verification status

- Astro page structure is migrated from the seven-page, pre-existing static demo.
- There are 12 intended prerendered routes: 6 top-level pages and 6 service detail pages (home, heating-cooling, services, areas, about, contact plus 6 service detail pages).
- Node-level content/security/route tests and JS syntax checks run without network access.
- **Astro package install, `astro check`, full build and browser rendering are NOT confirmed in this environment** because package registry DNS access is unavailable. Run `npm ci`/`npm install`, `npm run check`, and `npm run build` on a networked runner before release.
- Real booking, area verification and actual business details intentionally remain disabled.
- Mobile and screen-reader QA remain outstanding.


### Continuation review — November 30, 2026

The source-level contract tests now cover service-to-contact URL propagation, warm/cold/uneven/replacement selector context, demo disclosure, dual repair pathways, and request-type validation. The environment cannot reach the npm registry to install Astro dependencies; production build, Astro typecheck and screenshot/browser QA remain **unverified** until the CI runner or a networked workstation runs them.

No hosting configuration or deployment command is included.

### GitHub CI finding and repair

First PR workflow installed dependencies successfully and ran 13 Node tests, then `astro check` failed because `src/pages/services/index.astro` used `../` relative imports rather than `../../`. Corrected both imports and added a deterministic file-resolution regression test. Re-run Astro check/build in CI before approval; do not infer build success from Node tests.
