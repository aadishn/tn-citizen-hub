# TN Citizen Hub

An independent directory that helps Tamil Nadu residents discover government services, schemes and benefits. Browse by category or life event, search the catalog, and follow links to official portals.

This project is unaffiliated with the Government of Tamil Nadu. It provides informational summaries; applications, payments and document submission happen on the linked official portals. Confirm current requirements there before applying.

## Run locally

Use Node.js 22.18 or later and npm. No environment variables or external accounts are required for the current app.

```sh
git clone https://github.com/aadishn/tn-citizen-hub.git
cd tn-citizen-hub
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To run the production build:

```sh
npm run build
npm start
```

## Features

- Service and scheme directories with category pages and official portal links.
- Search across services, schemes and life events, with fuzzy matching, curated search phrases and result filters.
- Life-event guides that group relevant services and benefits.
- Document and eligibility summaries, content review dates and source references where recorded.
- Responsive navigation, keyboard skip link and reduced-motion support.
- Content validation and automated checks in GitHub Actions.

The current version is an English-only catalog backed by repository files. It has no database, backend application workflow, user accounts or document uploads.

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Build the production app. |
| `npm start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Generate Next.js route types and check TypeScript. |
| `npm run validate:content` | Check catalog records and references. |
| `npm test` | Run the automated tests. |
| `npm run check` | Run content validation, lint, type checking and tests. |

Run the same checks as CI before submitting changes:

```sh
npm run check
npm run build
```

The build is a separate step; `check` does not include it.

## Project structure

The app uses Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Fuse.js and Lucide icons.

| Path | Responsibility |
| --- | --- |
| `src/app/` | Pages, layouts, category routes, search and detail routes. |
| `src/components/` | Shared navigation, cards, search form and homepage sections. |
| `src/data/services.json` | Service descriptions, routing, documents and official links. |
| `src/data/schemes.json` | Benefit and eligibility summaries with official links. |
| `src/data/life-events.json` | Guides referencing service and scheme IDs. |
| `src/data/intent-mapping.json` | Common search phrases mapped to catalog IDs. |
| `src/data/featured.json` | IDs selected for the homepage. |
| `src/lib/` | Search, category URL and routing helpers. |
| `src/types/` | TypeScript content and search contracts. |
| `scripts/` | Catalog validation. |
| `tests/` | Automated regression tests. |
| `.github/workflows/ci.yml` | Checks for pull requests and pushes to `main`. |

Catalog data is imported directly into the app. Updates require a code change and rebuild; this is not a live government data feed. Known detail pages are generated at build time, while search uses the query in the URL.

## Content and trust

Catalog fields are editorial records, not a guarantee that a service remains available or that a visitor qualifies. `lastVerified` records the stated content review date; it does not represent a live availability check. Service statuses distinguish reviewed (`verified`), incomplete (`partial`) and discontinued (`deprecated`) entries. Scheme `priority` is an editorial discovery setting, not eligibility or approval priority.

Validation checks structure, dates, URLs and references. It does **not** verify government policy, link availability or factual accuracy. The app does not claim that every link or requirement is currently verified.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the catalog workflow and review expectations. Useful next improvements include Tamil localization, a documented recurring content review process, and more precise official source references.
