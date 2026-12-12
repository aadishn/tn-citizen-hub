const DAY_MS = 86_400_000;

export function parseUtcDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== value ? null : date;
}

function integerOption(value, name, minimum, maximum) {
  if (!/^\d+$/.test(String(value)) || Number(value) < minimum || Number(value) > maximum) {
    throw new Error(`${name} must be an integer from ${minimum} to ${maximum}.`);
  }
  return Number(value);
}

export function parseReviewOptions(args, now = new Date()) {
  const options = {
    asOf: now.toISOString().slice(0, 10), maxAgeDays: 90, checkLinks: false,
    strict: false, concurrency: 4, timeoutMs: 10_000, help: false,
  };
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--check-links") options.checkLinks = true;
    else if (arg === "--strict") options.strict = true;
    else if (arg === "--help" || arg === "-h") options.help = true;
    else if (["--max-age-days", "--as-of", "--concurrency", "--timeout-ms"].includes(arg)) {
      const value = args[++index];
      if (value === undefined) throw new Error(`Missing value for ${arg}.`);
      if (arg === "--as-of") {
        if (!parseUtcDate(value)) throw new Error("--as-of must be a real date in YYYY-MM-DD format.");
        options.asOf = value;
      } else if (arg === "--max-age-days") options.maxAgeDays = integerOption(value, arg, 1, 3650);
      else if (arg === "--concurrency") options.concurrency = integerOption(value, arg, 1, 8);
      else options.timeoutMs = integerOption(value, arg, 100, 30_000);
    } else throw new Error(`Unknown option: ${arg}. Run with --help for usage.`);
  }
  return options;
}

export function normalizeReviewUrl(value) {
  try {
    if (typeof value !== "string") return null;
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    url.hash = "";
    return url.href;
  } catch {
    return null;
  }
}

/** Read editorial dates; never change records or infer whether government policy is current. */
export function reviewCatalog({ services, schemes }, { asOf, maxAgeDays = 90 }) {
  const today = parseUtcDate(asOf);
  if (!today) throw new Error("The review date must be a real YYYY-MM-DD UTC date.");
  integerOption(maxAgeDays, "maxAgeDays", 1, 3650);
  if (!Array.isArray(services) || !Array.isArray(schemes)) throw new Error("Services and schemes must be arrays.");
  const entries = [["service", services], ["scheme", schemes]].flatMap(([type, records]) => records.map((record) => {
    const reviewed = parseUtcDate(record.lastVerified);
    const ageDays = reviewed ? Math.round((today.valueOf() - reviewed.valueOf()) / DAY_MS) : null;
    const reviewState = ageDays === null ? "invalid date" : ageDays < 0 ? "future date" : ageDays >= maxAgeDays ? "overdue" : "within interval";
    const urls = [...new Set([record.sourceUrl, record.officialPortal?.url].map(normalizeReviewUrl).filter(Boolean))];
    return {
      id: record.id, name: record.name, type, lastVerified: record.lastVerified,
      ageDays, reviewState, editorialStatus: type === "service" ? record.status : "not recorded", urls,
    };
  }));
  const priority = { "invalid date": 0, "future date": 1, overdue: 2, "within interval": 3 };
  entries.sort((left, right) => priority[left.reviewState] - priority[right.reviewState]
    || (right.ageDays ?? 0) - (left.ageDays ?? 0) || String(left.name).localeCompare(String(right.name), "en"));
  return {
    asOf, maxAgeDays, entries,
    overdueCount: entries.filter((entry) => entry.reviewState === "overdue").length,
    invalidDateCount: entries.filter((entry) => ["invalid date", "future date"].includes(entry.reviewState)).length,
  };
}

function classifyHttp(status) {
  if (status >= 200 && status < 300) return { state: "reachable", detail: "HTTP response received; policy not reviewed" };
  if ([401, 403, 429].includes(status)) return { state: "manual check", detail: "Access restricted or rate limited; check in a browser" };
  if (status >= 300 && status < 400) return { state: "manual check", detail: "Unresolved redirect; check in a browser" };
  return { state: "check failed", detail: "HTTP error; inspect the official page manually" };
}

async function checkOneLink(url, { fetchImpl, timeoutMs }) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let method = "HEAD";
  try {
    let response;
    for (const requestMethod of ["HEAD", "GET"]) {
      method = requestMethod;
      response = await fetchImpl(url, {
        method, signal: controller.signal, redirect: "follow",
        headers: { "User-Agent": "TN-Citizen-Hub-Editorial-Link-Check/1.0", ...(method === "GET" ? { Range: "bytes=0-0" } : {}) },
      });
      await response.body?.cancel();
      if (method === "HEAD" && [405, 501].includes(response.status)) continue;
      break;
    }
    return { url, method, status: response.status, ...classifyHttp(response.status) };
  } catch (error) {
    return {
      url, method, status: null, state: "check failed",
      detail: controller.signal.aborted ? `Timed out after ${timeoutMs} ms; check manually` : `Network check failed (${error.name || "Error"}); check manually`,
    };
  } finally {
    clearTimeout(timer);
  }
}

/** Inject fetch so tests never contact official portals. Deduplicate work and bound each request. */
export async function checkReviewLinks(urls, { fetchImpl, concurrency = 4, timeoutMs = 10_000 }) {
  integerOption(concurrency, "concurrency", 1, 8);
  integerOption(timeoutMs, "timeoutMs", 100, 30_000);
  if (typeof fetchImpl !== "function") throw new Error("A fetch implementation is required for link checks.");
  const uniqueUrls = [...new Set(urls.map((url) => normalizeReviewUrl(url) ?? url))];
  const results = new Array(uniqueUrls.length);
  let nextIndex = 0;
  await Promise.all(Array.from({ length: Math.min(concurrency, uniqueUrls.length) }, async () => {
    while (nextIndex < uniqueUrls.length) {
      const index = nextIndex++;
      const url = normalizeReviewUrl(uniqueUrls[index]);
      results[index] = url
        ? await checkOneLink(url, { fetchImpl, timeoutMs })
        : { url: uniqueUrls[index], method: null, status: null, state: "manual check", detail: "Invalid HTTPS URL; no request sent" };
    }
  }));
  return results;
}

const cell = (value) => String(value ?? "—").replaceAll("|", "\\|").replace(/[\r\n]+/g, " ");
const urlLink = (url) => `<${url.replaceAll("|", "%7C").replaceAll(">", "%3E").replaceAll("<", "%3C")}>`;

export function renderReviewReport(report, { linkChecks = null } = {}) {
  const checksByUrl = new Map((linkChecks ?? []).map((check) => [check.url, check]));
  const lines = [
    "# Catalog editorial review queue", "",
    `As of **${report.asOf} (UTC)**. Review interval: **${report.maxAgeDays} days**; entries become overdue at that age.`, "",
    `**${report.entries.length} entries · ${report.overdueCount} overdue · ${report.invalidDateCount} invalid or future review dates.**`, "",
    "This is a read-only triage report. Dates and editorial statuses are recorded metadata. HTTP responses do not establish policy accuracy, eligibility or application availability. No dates or content have been refreshed.", "",
    linkChecks === null ? "Link checks are off (offline report). Use `--check-links` to request bounded HTTP checks." : "Link checks use HEAD, with a small GET fallback for HTTP 405/501. HTTP 401/403/429 responses need a manual browser check.", "",
    "| Record | Type | Last reviewed | Age (days) | Review queue | Editorial status | Source / portal URLs | HTTP checks |",
    "| --- | --- | --- | ---: | --- | --- | --- | --- |",
  ];
  for (const entry of report.entries) {
    const results = entry.urls.map((url) => checksByUrl.get(url));
    const status = linkChecks === null ? "Not checked" : results.map((check) => check
      ? `${cell(check.state)}${check.status ? ` (${check.status} ${check.method})` : ""}: ${cell(check.detail)}`
      : "Not checked").join("<br>");
    lines.push(`| ${cell(entry.name)} (${cell(entry.id)}) | ${entry.type} | ${cell(entry.lastVerified)} | ${cell(entry.ageDays)} | ${entry.reviewState} | ${cell(entry.editorialStatus)} | ${entry.urls.map(urlLink).join("<br>") || "No usable HTTPS source recorded"} | ${status || "No usable HTTPS source recorded"} |`);
  }
  lines.push("", "Review overdue or incomplete entries against the specific official guidance, record evidence in a pull request, and update `lastVerified` only after a substantive policy-content review. Review Tamil translation fidelity separately; a translation edit alone does not renew the policy review date.", "");
  return lines.join("\n");
}
