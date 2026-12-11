# Atmos — Modular HVAC / Astro

An independent, modular **Astro static website** for a fictional U.S. residential HVAC contractor. It uses a custom home-weather-station visual language with an original illustrated airflow cutaway. The Kondra Concept B thread is a **craft reference**, not a source of branding or copy. The existing Air Care project is separate.

## Start

Requires Node.js 20.10+. Run:

```bash
npm install
npm run dev
npm run build
npm run check
npm run preview
```

Astro generates static HTML, with JavaScript only for accessible menu, illustration mode, comfort-path selector and demo form validation. No client framework or runtime AI needed.

## Routes

- `/` — home: house cutaway, comfort selector, seasonal pathways, services and process
- `/heating-cooling/` — repair/maintenance/replacement decision routes
- `/services/` — all six service categories
- `/services/[slug]/` — six **prerendered** detail pages: cooling, heating, heat-pumps, air-quality, maintenance, replacement
- `/areas/` — practical coverage guidance without a fake ZIP checker or unverified locations
- `/about/` — values and gated trust evidence
- `/contact/` — accessible **demo-only** contact flow; no data is sent

## Architecture

| Location | Purpose |
|---|---|
| `src/pages/**/*.astro` | Astro route entrypoints and static service generation |
| `src/layouts/SiteLayout.astro` | Shared semantic shell, SEO and navigation |
| `src/components/*.astro` | Authored homepage sections and shared six-service detail template |
| `src/lib/content.js` | CMS-ready business and service content records |
| `src/lib/visuals.js` | Original house SVG, controlled UI graphics and shared navigation |
| `src/lib/templates.js` | Remaining legacy HTML templates for the heating/cooling decision route only; incremental Astro migration |
| `src/scripts/interactions.js` | Progressive enhancement, no UI re-rendering or API calls |
| `src/styles/global.css` | Original design tokens, typography and responsive system |

Business facts, contact details, coverage, credentials and reviews are deliberately blank until verified. `brand.demo` inserts a `noindex` directive so the example cannot masquerade as a real company in search. Remove only after a real owner approves publication content.

## Production gate

This is a working implementation template, **not a live contractor website**. Before publishing for a real company: verify the legal name/credentials, claims, locations, hours, phone, licensed media and technical copy; wire a server-validated secure booking endpoint or scheduler; approve localized emergency guidance; audit accessibility including screen readers and mobile; and measure CWV. Never report demo-only form submission as a completed booking.

See `docs/IMPLEMENTATION.md`, `docs/DESIGN-AUDIT.md` and `docs/QA.md`.

## Firebase Hosting release target

This repository targets Firebase Hosting project `atmos-hvac` for the fictional portfolio site. **Astro remains a static build**, so no Firebase browser SDK, Analytics, Auth, Firestore, Functions, or CMS is required.

- `firebase.json` serves the `dist/` output and sets a noindex response header.
- `.firebaserc` selects the public project ID (not deployment authorization).
- `npm run check && npm run build && node scripts/verify-firebase-build.mjs` validates the static output.
- `.github/workflows/deploy-firebase.yml` deploys automatically after a passing main-branch quality run and also supports a manual fallback; it requires an authorized GitHub secret named `FIREBASE_SERVICE_ACCOUNT_ATMOS_HVAC`. Never put the service-account JSON in code, chat, or version control.
- Set up the default Firebase Hosting site in the Firebase console if it doesn't exist, then authorize the GitHub Action using least-privileged credentials. Firebase CLI's `firebase init hosting:github` can provision the service account and a GitHub secret, but review any generated workflow before adopting it.
- Alternatively, from an already authenticated local Firebase CLI: `npm run build && node scripts/verify-firebase-build.mjs && firebase deploy --only hosting --project atmos-hvac`.

The default Hosting addresses are expected to be `https://atmos-hvac.web.app/` and `https://atmos-hvac.firebaseapp.com/`, but neither URL is evidence of a successful release until a Hosting deployment is confirmed. GitHub Pages support is retained only as an optional manual fallback; it is no longer triggered by pushes to `main`.

This is still a **fictional site**: no service coverage, credentials, customer reviews, prices, guarantees, live dispatch, or real form submission. Do not install Google Analytics without a separate purpose, disclosure, and consent decision.

## Editorial module pass

The homepage and six service guides now compose real Astro sections rather than duplicated HTML-string templates. `ui/SectionLabel` and `ui/ServiceCard` provide reusable primitives, and `src/lib/types.ts` documents each service record. Service-directory modules reuse exactly the same cards as the homepage; heating and cooling lead, followed by four secondary services. The house cutaway remains the original visual anchor and does not represent live telemetry. More specific copy replaces generic slogans and fake measurement badges.

Pull request builds upload a short-lived `atmos-static-preview` artifact for manual screenshot/keyboard review. Publishing to Firebase is gated behind a successful merge-to-main quality run; PR pushes themselves do not deploy.

## Seasonal pathway / Pass 03

The two seasonal guides are now authored components: `SeasonalGuide.astro`, `SeasonPathCard.astro` and a reusable `SeasonRoomIllustration.astro`. Approved homeowner observations, page headings and guide URLs are centralized in `src/lib/content.js`; the SVGs are conceptual room illustrations, not engineering diagrams.

The `brand.companyStory` record is deliberately unapproved and empty. A family or company story must be supported by approved first-party source material (origin, people, dates, images and claims), not inferred from a fictional brand. Keep the About page informational until this evidence is supplied. No CMS is installed; records can later be mapped to a small CMS without altering the static-route contract.

## Service Areas / Pass 06

The service-areas route now uses `AreasExperience.astro` and an original `NeighborhoodStudy.astro` illustration. It does not suggest that a fictional business covers a city, ZIP code, or street. Only explicit approval (`coverageApproved`), a non-demo business, and actual verified records permit a public coverage list. See `docs/AREAS-PASS-06.md`.
