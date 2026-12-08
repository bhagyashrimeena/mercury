# Mercury website brand guide

## Palette and typography

| Role | Colour | Use |
| --- | --- | --- |
| Mercury Sand | `#EDE5D6` | Main canvas and inverse text |
| Mercury Ink | `#292D28` | Primary text, actions, footer and organizer navigation |
| Mercury Clay | `#C77959` | Court artwork, rules, details and intentional emphasis |
| Deep clay | `#85462F` | Links, focus indicators and accent text on light surfaces |
| Light clay | `#E9AF94` | Accent text and highlights on ink |
| Paper | `#F8F4EC` | Cards, form panels and editorial copy |

Use semantic properties in `public/brand-tokens.css` for colour, type, spacing, borders, radius, elevation and motion. Use Manrope for interface copy, Archivo for display headings and Georgia sparingly for editorial emphasis. Archivo and Manrope are self-hosted with their OFL licences. Use functional status tokens for warnings, errors and success and pair them with readable text.

Keep sand and paper dominant. Prefer ink for primary actions. Use deep clay for small text on light backgrounds and reserve signature clay for artwork and surfaces. Use the accent-light token for small highlights on ink. Favour restrained borders, modest radii and a visible focus outline. Movement should respect reduced-motion preferences.

## Logo assets

The supplied icon archive has six colourways: Heritage, Dark Athletic, Terracotta, Evening Court, Warm Expression and Sporting Nostalgia. Each shares the same winged-ball geometry and comes with five square PNG sizes, a square SVG and three Android adaptive layers. The five transparent symbol variants are black, clay, ink, sand and white. The archive also contains the geometry master and a colourway contact sheet.

| Asset | Source | Usage |
| --- | --- | --- |
| `wordmark-ink.webp` | Mercury Winged Wordmark | Light navigation, account information and the sand or clay poster |
| `wordmark-sand-clay.webp` | Mercury with Clay Wings | Footer, sign-in, organizer header and ink poster |
| `wordmark-share.png` | Ink wordmark, PNG encoding | Server-rendered 1200 × 630 Open Graph and Twitter card |
| `favicon.svg`, `apple-touch-icon.png`, `/favicon.ico` | Heritage | Browser and device icons |
| `symbol-ink.svg`, `symbol-sand.svg`, `symbol-clay.svg` | Transparent archive masters | Loading, empty states, then promotional and cover artwork according to contrast |

The two supplied wordmark WebPs have opaque colour backgrounds. The website versions remove those backgrounds and preserve the letter and wing shapes through raster extraction, transparent edges and a uniform resize. Give the wordmark clear space, keep its intrinsic aspect ratio, and use a home-link accessible name when it functions as navigation. State and cover symbols are decorative when adjacent text carries their meaning. The winged ball is the compact mark supplied in this brief.

Approved organizer images take precedence on listing covers. Existing illustrative sports photos keep their disclosure and licensing context. Generic covers use court markings without implying event photography, confirmed registration or inventory.

## Route and state coverage

| Area | Routes and shared states |
| --- | --- |
| Public discovery | Home, Explore, URL-backed search and filters, directory cards, listing details, public event details and registration handoff |
| Player | Account, sign-in and sign-out, My games and updates, booking flow and pass, legacy sample and demo pages |
| Organizer | Public landing, submission and preview, workspace home, event list, editor, context tabs, participants, requests, services, settings and Creative Studio |
| Information and operations | About, how it works, support, terms, privacy, community guidelines, Android app account deletion, owner desk and missing pages |
| Cross-cutting | Desktop and mobile shell, menus, footer, forms, dialogs, focus, save controls, loading, empty and error states, favicon and social card |

The catch-all route and client modules use the same public assets. Existing listing and booking data, service endpoints, authentication contracts, route slugs and SEO logic are preserved. The `public/styles.css`, `public/in-play.css` and `public/organizer-workspace.css` layers consume tokens. `public/court-culture.css` composes the shared visual system and its responsive layouts.

## Release procedure

Run `npm run check`, `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`. Review the pull request’s browser jobs and Vercel preview. The local browser review uses repository listings and isolated test sessions for account and organizer states. On an authorized deployment preview, exercise real Google and email sign-in, saved listings, notification updates, organizer edits and roster operations with a test account. Check the preview’s public access configuration, favicon and social image before merging. Ship through the existing deployment process. A rollback is a revert of the brand pull request.
