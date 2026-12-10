# Atmos / typography system

**Chosen pairing:** Cabinet Grotesk (display) + Ranade (UI and reading text) from Fontshare; IBM Plex Mono is retained only for the original illustration annotations and functional microcopy.

## Authoritative assignments

| Role | Font | Weights requested | CSS token |
| --- | --- | --- | --- |
| Display headings, brand name, section titles, card headings | Cabinet Grotesk | 400 / 500 / 700 / 800 | `--heading` |
| Body copy, navigation, buttons, inputs, labels | Ranade | 400 / 500 / 600 / 700 | `--body` |
| Diagram annotations, true metadata | IBM Plex Mono | 400 / 500 / 600 | `--mono` |

- All 12 static pages inherit the type system through `SiteLayout.astro`.
- Fonts load through two stylesheet links in the shared document head, with `display=swap`. Avoid a blocking CSS `@import` and avoid vendoring the proprietary font files.
- Fontshare: https://www.fontshare.com/fonts/cabinet-grotesk and https://www.fontshare.com/fonts/ranade.
- Licensing reference: https://www.fontshare.com/licenses/itf-ffl. The ITF Free Font License permits personal/commercial use; do not alter, bundle, upload, share or redistribute the proprietary fonts themselves. External CDN request behavior and privacy requirements should be reviewed before customer production use.
- Fallbacks are system-ui and generic sans. Fontshare must be reachable to see the selected families; CI can prove markup and static output, not the third-party CDN's availability at every client.
- Hero and service typography has restrained letter spacing and targeted 760 / 470 / 350px size rules; do not replace the page's existing art direction or functional content.

## Review gate

Inspect **actual loaded fonts**, not fallbacks, at 1440 / 834 / 390 / 320 px; test the hero's `Make room` line, service card titles (`Indoor air quality`, `System replacement`), mobile menu, buttons, form fields, focus states, and browser zoom at 200%.

Check the browser network panel for both Fontshare and Google Mono, layout shift during font swap, and that a font fetch failure has readable fallbacks. No site changes are sent to Firebase by CI; the Hosting deployment remains manual-only.
