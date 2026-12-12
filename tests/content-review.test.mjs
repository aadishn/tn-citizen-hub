import assert from "node:assert/strict";
import test from "node:test";
import { checkReviewLinks, normalizeReviewUrl, parseReviewOptions, parseUtcDate, renderReviewReport, reviewCatalog } from "../scripts/content-review.mjs";

const service = (id, date, extras = {}) => ({
  id, name: id, lastVerified: date, status: "partial", officialPortal: { url: "https://www.tn.gov.in/" }, ...extras,
});

test("uses UTC calendar dates and rejects impossible dates without local-time arithmetic", () => {
  assert.equal(parseReviewOptions([], new Date("2026-12-05T00:15:00+05:30")).asOf, "2026-12-04");
  assert.equal(parseUtcDate("2024-02-29").toISOString(), "2024-02-29T00:00:00.000Z");
  for (const invalid of ["2026-02-29", "2026-02-30", "2026-1-01", "invalid", undefined]) assert.equal(parseUtcDate(invalid), null);
});

test("queues records at the review interval and flags invalid or future dates", () => {
  const catalog = { services: [service("not-due", "2026-09-07"), service("due", "2026-09-06"), service("invalid", "2026-02-30"), service("future", "2026-12-06")], schemes: [] };
  const before = structuredClone(catalog);
  const report = reviewCatalog(catalog, { asOf: "2026-12-05", maxAgeDays: 90 });
  const byId = new Map(report.entries.map((entry) => [entry.id, entry]));
  assert.equal(byId.get("not-due").ageDays, 89);
  assert.equal(byId.get("not-due").reviewState, "within interval");
  assert.equal(byId.get("due").ageDays, 90);
  assert.equal(byId.get("due").reviewState, "overdue");
  assert.equal(report.overdueCount, 1);
  assert.equal(report.invalidDateCount, 2);
  assert.deepEqual(catalog, before, "auditing must not change editorial metadata");
});

test("normalizes source URLs and keeps scheme editorial status separate from discovery priority", () => {
  const report = reviewCatalog({
    services: [service("one", "2026-12-04", { sourceUrl: "https://www.tn.gov.in/#guidance" })],
    schemes: [{ id: "scheme", name: "Scheme", lastVerified: "2026-12-04", priority: "high", officialPortal: { url: "https://www.tn.gov.in/" } }],
  }, { asOf: "2026-12-05" });
  assert.deepEqual(report.entries.find((entry) => entry.id === "one").urls, ["https://www.tn.gov.in/"]);
  assert.equal(report.entries.find((entry) => entry.id === "scheme").editorialStatus, "not recorded");
  for (const invalid of ["http://example.com", "javascript:alert(1)", "/local", "https://user:password@example.com", null]) assert.equal(normalizeReviewUrl(invalid), null);
});

test("validates bounded CLI options and supports deterministic offline strict reports", () => {
  const options = parseReviewOptions(["--as-of", "2026-12-05", "--max-age-days", "30", "--concurrency", "2", "--timeout-ms", "500", "--strict"]);
  assert.equal(options.maxAgeDays, 30);
  assert.equal(options.concurrency, 2);
  assert.equal(options.timeoutMs, 500);
  assert.equal(options.strict, true);
  assert.equal(options.checkLinks, false);
  for (const args of [["--unknown"], ["--as-of", "2026-02-30"], ["--max-age-days"], ["--max-age-days", "0"], ["--timeout-ms", "30001"], ["--concurrency", "9"]]) {
    assert.throws(() => parseReviewOptions(args));
  }
});

test("falls back from unsupported HEAD to GET and deduplicates normalized URLs", async () => {
  const calls = [];
  const checks = await checkReviewLinks(["https://example.com/#one", "https://example.com/#two"], {
    fetchImpl: async (url, options) => {
      calls.push({ url, method: options.method, range: options.headers.Range });
      return { status: options.method === "HEAD" ? 405 : 206 };
    },
  });
  assert.deepEqual(calls, [
    { url: "https://example.com/", method: "HEAD", range: undefined },
    { url: "https://example.com/", method: "GET", range: "bytes=0-0" },
  ]);
  assert.equal(checks.length, 1);
  assert.equal(checks[0].state, "reachable");
  assert.match(checks[0].detail, /policy not reviewed/);
});

test("classifies access restrictions as manual checks and HTTP errors as failed checks", async () => {
  for (const status of [401, 403, 429, 404, 503]) {
    const [check] = await checkReviewLinks(["https://example.com/"], { fetchImpl: async () => ({ status }) });
    assert.equal(check.state, [401, 403, 429].includes(status) ? "manual check" : "check failed");
    assert.equal(check.status, status);
  }
  let calls = 0;
  const [invalid] = await checkReviewLinks(["http://example.com/"], { fetchImpl: async () => { calls += 1; } });
  assert.equal(invalid.state, "manual check");
  assert.equal(calls, 0);
});

test("bounds concurrent checks and converts request timeouts to review findings", async () => {
  let active = 0;
  let peak = 0;
  const checks = await checkReviewLinks(Array.from({ length: 5 }, (_, index) => `https://example.com/${index}`), {
    concurrency: 2, timeoutMs: 100,
    fetchImpl: async (_url, { signal }) => {
      active += 1;
      peak = Math.max(peak, active);
      try {
        await new Promise((_resolve, reject) => signal.addEventListener("abort", () => reject(new Error("aborted")), { once: true }));
      } finally {
        active -= 1;
      }
    },
  });
  assert.equal(peak, 2);
  assert.equal(checks.length, 5);
  assert.ok(checks.every((check) => check.state === "check failed" && check.detail.includes("Timed out after 100 ms")));
});

test("renders inspectable Markdown without presenting HTTP checks as policy verification", () => {
  const report = reviewCatalog({ services: [service("record|name", "2026-06-02")], schemes: [] }, { asOf: "2026-12-05" });
  const offline = renderReviewReport(report);
  assert.match(offline, /1 overdue/);
  assert.match(offline, /record\\\|name/);
  assert.match(offline, /<https:\/\/www\.tn\.gov\.in\/>/);
  assert.match(offline, /Link checks are off/);
  const online = renderReviewReport(report, { linkChecks: [{ url: "https://www.tn.gov.in/", state: "manual check", status: 403, method: "HEAD", detail: "Check manually" }] });
  assert.match(online, /manual check \(403 HEAD\)/);
  assert.match(online, /HTTP responses do not establish policy accuracy/);
  assert.match(online, /translation edit alone does not renew the policy review date/);
});
