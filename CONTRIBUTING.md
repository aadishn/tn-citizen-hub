# Contributing

Use Node.js 22.18 or later, install with `npm ci`, and keep changes focused. Follow [AGENTS.md](AGENTS.md); this repository requires reading the relevant bundled Next.js documentation before changing framework code.

## Updating the catalog

1. Find the relevant official department or government portal. Check the specific service or scheme guidance, including its publication date and geographic scope.
2. Update `src/data/services.json` or `src/data/schemes.json`, following the existing records and `src/types/content.ts`.
3. Update linked life events, curated search terms and featured entries when relevant. References use record **IDs**, not display names.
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

## Checks

```sh
npm run check
npm run build
```

The first command runs catalog validation, ESLint, Next.js route type generation, TypeScript and automated tests. The second builds the app. GitHub Actions runs these checks on pull requests and pushes to `main` using Node.js 22.

The content validator catches malformed fields, duplicate IDs and slugs, invalid dates, unsafe portal URL formats, category URL collisions and missing references. It makes no network requests and cannot establish whether content or an official link is current. Verify those manually against the cited sources.

For UI changes, check small screens, keyboard navigation, visible focus, readable labels and reduced-motion behavior. Add meaningful regression coverage for changed logic; do not add tests that merely repeat static markup.

## Future work

Tamil localization and a regular, evidence-backed review process would make the directory more useful. Keep new translations linked to stable catalog IDs, and distinguish translation review from factual policy review. Propose broader changes such as accounts or application handling separately; the current app is an informational directory with no backend or account system.
