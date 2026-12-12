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
- English and Tamil browsing, search and detail pages, with a language switch that preserves the current page and query.
- Responsive navigation, keyboard skip link and reduced-motion support.
- Catalog and translation validation, automated checks, and a monthly editorial review queue in GitHub Actions.

The catalog is backed by repository files. English uses the existing URLs; Tamil pages use the `/ta` prefix. Both languages share stable record IDs, category slugs and official destinations. The app has no database, backend application workflow, user accounts or document uploads.

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Build the production app. |
| `npm start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Generate Next.js route types and check TypeScript. |
| `npm run validate:content` | Check catalog records, references and Tamil translation coverage. |
| `npm run review:content` | Print an offline editorial review queue; default review interval is 90 days. |
| `npm test` | Run the automated tests. |
| `npm run test:routes` | Verify both languages against a running production server (default port 3100). |
| `npm run check` | Run content validation, lint, type checking and tests. |

Run the same checks as CI before submitting changes:

```sh
npm run check
npm run build
```

The build is a separate step; `check` does not include it. CI also starts the production app and checks locale routing, HTML language declarations, bilingual searches and missing-page responses. To run that check locally, use two terminals:

```sh
# Terminal 1, after npm run build
npm start -- --hostname 127.0.0.1 --port 3100
# Terminal 2
npm run test:routes
```

You can pass a different base URL with `npm run test:routes -- http://127.0.0.1:3000`.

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
| `src/data/translations/ta.json` | Tamil content and category labels keyed to canonical IDs. |
| `src/lib/` | Search, locale, category URL and routing helpers. |
| `src/proxy.ts` | Locale routing while preserving the public English URLs. |
| `src/types/` | TypeScript content and search contracts. |
| `scripts/` | Catalog/translation validation and read-only editorial review reporting. |
| `tests/` | Automated regression tests. |
| `.github/workflows/ci.yml` | Checks for pull requests and pushes to `main`. |
| `.github/workflows/content-review.yml` | Monthly and manually triggered editorial review reports. |

Catalog data is imported directly into the app. Updates require a code change and rebuild; this is not a live government data feed. Known detail pages are generated at build time, while search uses the query in the URL.

## Content and trust

Catalog fields are editorial records, not a guarantee that a service remains available or that a visitor qualifies. `lastVerified` records the stated content review date; it does not represent a live availability check. Service statuses distinguish reviewed (`verified`), incomplete (`partial`) and discontinued (`deprecated`) entries. Scheme `priority` is an editorial discovery setting, not eligibility or approval priority.

Validation checks structure, dates, URLs, references and translation coverage. It does **not** verify government policy or translation accuracy. The app does not claim that every link or requirement is currently verified.

## Editorial review reports

Run the offline report without changing any data:

```sh
npm run review:content
npm run review:content -- --max-age-days 60 --as-of 2026-12-05
```

The report lists service and scheme source URLs, recorded editorial statuses, review dates and ages calculated from UTC calendar dates. Records become overdue at the configured interval. Invalid or future dates are flagged. Life-event references and translation completeness are checked by `validate:content`.

Optional HTTP checks use up to four concurrent requests, a 10-second budget per URL, HEAD first, and a small GET fallback when HEAD is unsupported:

```sh
npm run review:content -- --check-links
npm run review:content -- --check-links --timeout-ms 5000 --concurrency 2
npm run review:content -- --strict
```

HTTP success only means the server responded. HTTP 401, 403 and 429 responses require a manual browser check. Network failures and other HTTP errors are reported for investigation; they do not establish whether a policy changed. `--strict` exits with status 1 for overdue, invalid or future review dates. The default report succeeds while showing the review queue.

The [editorial review workflow](.github/workflows/content-review.yml) runs on the first day of each month at 03:20 UTC (08:50 IST), and can be run manually from GitHub Actions. It uses the 90-day interval, checks links, and writes the report to the job log and step summary. It has read-only repository permissions and does not edit content, refresh dates, open issues or post comments.

A maintainer must still review the official guidance and submit evidence-backed changes. Tamil translation review is a separate task; translating a record does not renew its policy review date. See [CONTRIBUTING.md](CONTRIBUTING.md) for the review checklist.

The [initial source audit](docs/content-review-2026-12-05.md) records the evidence behind the first eligibility corrections and the manual checks still needed. Full policy verification and native Tamil editorial review remain open.
