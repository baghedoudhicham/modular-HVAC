# Deployment handoff — Atmos

Atmos is a static Astro 5 website hosted on Firebase Hosting project `atmos-hvac`.

## Release gating
- A pull request runs **Astro quality** and does not deploy.
- After review and merge into `main`, a **successful push-triggered quality workflow** starts the live Hosting deploy automatically; `workflow_run` verifies the event is a successful quality run from the main branch.
- The deploy job checks out the **exact quality-tested SHA** and rejects obsolete commits if main advanced.
- The deploy job repeats Astro checks and build, verifies all 12 static routes and all four hero WebP assets, and uses the existing GitHub secret `FIREBASE_SERVICE_ACCOUNT_ATMOS_HVAC`.
- Manual `workflow_dispatch` remains available for explicit redeploys, but the user does not have to initiate a normal merged release.
- The site is **fictional**, noindex, and the contact form is a local preview only. Never add fake service coverage or live dispatch.
- No Firebase SDK or Analytics is installed.

## Verification and rollback
- Inspect the publish job, then check `https://atmos-hvac.web.app/` for the updated comfort section, asset HTTP responses, demo form and site disclaimers.
- To rollback, revert the relevant main commit and allow its verified quality run to redeploy, or use Firebase Hosting release history in the console.
