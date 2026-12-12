# Contributing

Use Node.js 22.18 or later, install with `npm ci`, and keep changes focused. Follow [AGENTS.md](AGENTS.md); this repository requires reading the relevant bundled Next.js documentation before changing framework code.

## Updating the catalog

1. Find the relevant official department or government portal. Check the specific service or scheme guidance, including its publication date and geographic scope.
2. Update `src/data/services.json` or `src/data/schemes.json`, following the existing records and `src/types/content.ts`.
3. Update linked life events, curated search terms, featured entries and Tamil translations when relevant. References use record **IDs**, not display names.
4. Run the checks below and review the rendered page, including its official portal link and empty-document fallback.
5. Include the official source URL, what changed and the review date in your pull request. Explain any details that remain unconfirmed.

Use concise summaries. Do not infer eligibility, fees, benefit amounts, required documents or application availability from a scheme name. If guidance is incomplete, say so and direct visitors to the official instructions. Empty document lists mean requirements have not been listed here, not that no documents are needed.

## Important fields

| Field | Convention |
| --- | --- |
| `id` | Stable identifier, unique within its collection; preserve it when renaming an entry. |
| `slug` | Unique lowercase URL segment with hyphens; changing it changes the page URL. Avoid reserved `category` and `categories` slugs. |
| `category` | Reuse an existing category where appropriate. Category names generate URL slugs and must not collide. |
| `officialPortal` | Human-readable name and absolute HTTPS URL for the relevant official service or information page. Prefer a precise page over a broad homepage. |
| `sourceUrl` | Optional service source reference; record the official page supporting the summary. For other source evidence, include links in the pull request. |
| `lastVerified` | Actual review date in `YYYY-MM-DD` format. Do not refresh it for formatting changes or an automated build. |
| Service `routingType` | `national`, `state`, `district` or `localBody`, matching the service's scope. |
| Service `status` | `verified` for a reviewed summary; `partial` where requirements or coverage remain incomplete; `deprecated` for a discontinued entry. |
| Scheme `priority` | `high`, `medium` or `low` editorial discovery priority. It does not establish entitlement or application priority. |

`verified` is an editorial status, not a promise that every condition or link is current. Never add unsupported “100% verified” claims. Review inherited records against primary sources before expanding their claims.

## Cross-references

- `life-events.json`: `services` and `schemes` contain IDs from the matching collections. Every guide must reference at least one existing entry.
- `intent-mapping.json`: each phrase has a `targetType` (`service` or `scheme`) and an existing `targetId`. Avoid duplicate phrases after case and whitespace normalization.
- `featured.json`: `featuredServices` and `featuredSchemes` contain IDs from the matching collections.
- `featured.ts` exposes the featured JSON to app components; keep the selection in JSON so the validator can inspect it.

## Tamil translations

English catalog records remain the source for IDs, slugs, category keys, URLs, review dates, statuses and other policy metadata. Keep translated copy in `src/data/translations/ta.json`:

- `services`: every service ID maps to translated `name`, `description`, `department`, `documents`, `keywords` and `officialPortal.name`.
- `schemes`: every scheme ID maps to translated `name`, `benefit`, `beneficiary`, `eligibility`, `documents`, `keywords` and `officialPortal.name`.
- `lifeEvents`: every life-event ID maps to translated `title` and `description`.
- `categories`: every canonical category name maps to its Tamil label.

Translate each document and eligibility item in its original order, preserving list length and qualifications. Preserve empty lists when requirements have not been recorded. Tamil search keywords can include additional natural phrases. Do not translate or duplicate IDs, category slugs, URLs, `lastVerified`, service status or scheme priority into the translation file.

Validation requires complete ID/category coverage, non-empty strings, expected fields and matching document/eligibility list lengths; it rejects orphaned keys and canonical metadata in translations. These checks cannot establish Tamil fluency or policy fidelity. A Tamil reader should review terminology, readability, conditions and whether a translation preserves uncertainty in the original. Check both desktop and mobile rendering, native Tamil search terms, the language switch, and keyboard access. Verify the English URLs still work and Tamil routes use `/ta`.

Record translation reviewers and any remaining uncertainties in the pull request. Translation review and factual policy review are independent. Do not change `lastVerified` for a translation-only edit, spelling fix or layout change.

## Recurring policy-content review

Use the [editorial review workflow](.github/workflows/content-review.yml) job summary as a monthly queue, or run the read-only report locally:

```sh
npm run review:content
npm run review:content -- --max-age-days 90 --check-links
npm run review:content -- --strict
```

The scheduled workflow runs on the first day of each month at 03:20 UTC (08:50 IST). GitHub Actions also supports manual runs with a custom interval and optional link checks. The default interval is 90 days. The report includes source URLs, recorded status, review date and age; it flags overdue, invalid and future dates. `--as-of YYYY-MM-DD` makes a report reproducible. `--strict` exits 1 for those date findings; ordinary reports remain successful so the review queue can be inspected.

Link checks use HEAD and fall back to a small GET for HTTP 405/501. Requests have bounded timeouts and concurrency. A successful response does not prove that guidance is accurate or applications are open. HTTP 401/403/429 responses need a manual browser check; other failures may reflect temporary outages or network restrictions. Investigate the specific official source rather than inferring that a service was discontinued.

For each overdue entry, incomplete summary or reported link problem:

1. Open the specific official source and confirm department, geographic scope, publication/update dates and whether the service or scheme is currently offered. Find a more precise official source if the recorded URL is only a homepage.
2. Check every stated benefit, eligibility condition, required document, application route, fee and deadline against the guidance. Keep caveats where the source is incomplete. Do not add requirements or entitlements by inference.
3. Compare the summary with its source, update canonical records and references as needed, and set the appropriate service status. Retain `partial` when important details remain unconfirmed.
4. Review affected Tamil translations separately for meaning, conditions and clarity. A policy check does not imply translation approval, and a language review does not imply policy approval.
5. Record the exact source URL, reviewer, actual review date, findings and remaining uncertainty in a pull request. Update `lastVerified` only after completing the substantive policy-content review, including when it confirms the existing summary without changes.
6. Run validation, automated checks and the build. Inspect both language versions before merging.

The workflow only reads repository data and public HTTP responses and writes logs/step summaries. It never changes review dates, marks policies verified, edits files, opens issues, posts comments or sends messages. A maintainer is responsible for performing and recording the review.

## Checks

```sh
npm run check
npm run build
```

The first command runs catalog validation, ESLint, Next.js route type generation, TypeScript and automated tests. The second builds the app. GitHub Actions runs these checks on pull requests and pushes to `main` using Node.js 22.

The content validator catches malformed fields, duplicate IDs and slugs, invalid dates, unsafe portal/source URL formats, category URL collisions, missing references and incomplete or structurally inconsistent Tamil translations. It makes no network requests and cannot establish whether content, translation meaning or an official link is current. Verify those manually against the cited sources.

For UI changes, check small screens, keyboard navigation, visible focus, readable labels and reduced-motion behavior. Add meaningful regression coverage for changed logic; do not add tests that merely repeat static markup.

Propose broader changes such as accounts or application handling separately; the current app is an informational directory with no backend or account system.

After routing changes, build and start the production app on port 3100, then run `npm run test:routes`. This exercises both languages and protects the English compatibility rewrite from redirect loops.
