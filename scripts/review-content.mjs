import { appendFile, readFile } from "node:fs/promises";
import { checkReviewLinks, parseReviewOptions, renderReviewReport, reviewCatalog } from "./content-review.mjs";

const help = `Usage: npm run review:content -- [options]

Read-only editorial age report; no network requests unless --check-links is set.

  --max-age-days N  Review interval, 1–3650 days (default 90)
  --as-of DATE     Report date in YYYY-MM-DD UTC (default current UTC date)
  --check-links    Check source and portal HTTP responses (does not verify policy)
  --timeout-ms N   Total request budget per URL, 100–30000 ms (default 10000)
  --concurrency N  Concurrent URL checks, 1–8 (default 4)
  --strict         Exit 1 for overdue, invalid or future review dates
  --help           Show this help
`;

try {
  const options = parseReviewOptions(process.argv.slice(2));
  if (options.help) {
    console.log(help);
  } else {
    const readData = async (name) => JSON.parse(await readFile(new URL(`../src/data/${name}.json`, import.meta.url), "utf8"));
    const [services, schemes] = await Promise.all([readData("services"), readData("schemes")]);
    const report = reviewCatalog({ services, schemes }, options);
    const linkChecks = options.checkLinks ? await checkReviewLinks(report.entries.flatMap((entry) => entry.urls), {
      fetchImpl: globalThis.fetch, concurrency: options.concurrency, timeoutMs: options.timeoutMs,
    }) : null;
    const markdown = renderReviewReport(report, { linkChecks });
    console.log(markdown);
    if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, `${markdown}\n`, "utf8");
    if (options.strict && (report.overdueCount > 0 || report.invalidDateCount > 0)) process.exitCode = 1;
  }
} catch (error) {
  console.error(`Content review failed: ${error.message}`);
  process.exitCode = 1;
}
