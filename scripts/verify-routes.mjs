import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";

const baseUrl = process.argv[2] ?? "http://127.0.0.1:3100";
const readData = async (name) => JSON.parse(await readFile(new URL(`../src/data/${name}.json`, import.meta.url), "utf8"));
const [services, schemes, events] = await Promise.all(["services", "schemes", "life-events"].map(readData));
const categories = (items) => [...new Set(items.map((item) => item.category.toLowerCase().replace(/\s+/g, "-")))];
const paths = ["/", "/services", "/schemes", "/life-events", "/services/categories", "/schemes/categories", "/search", "/search?q=income&q=college", "/search?q=college&type=unexpected",
  ...services.map((item) => `/services/${item.slug}`), ...schemes.map((item) => `/schemes/${item.slug}`),
  ...events.map((item) => `/life-events/${item.slug}`),
  ...categories(services).map((category) => `/services/category/${category}`), ...categories(schemes).map((category) => `/schemes/category/${category}`),
];

// Allow the production server a short startup window, including in CI.
let ready = false;
for (let attempt = 0; attempt < 20; attempt++) {
  try { await fetch(new URL("/icon.svg", baseUrl), { signal: AbortSignal.timeout(1000) }); ready = true; break; }
  catch { await delay(500); }
}
assert.ok(ready, `Server did not start at ${baseUrl}`);

let checked = 0;
for (const lang of ["en", "ta"]) {
  const prefix = lang === "ta" ? "/ta" : "";
  for (const path of paths) {
    const localized = prefix + (path === "/" && prefix ? "" : path);
    const response = await fetch(new URL(localized, baseUrl), { redirect: "manual", signal: AbortSignal.timeout(10000) });
    assert.equal(response.status, 200, `${localized} must render directly without a redirect`);
    const html = await response.text();
    assert.match(html, new RegExp(`<html[^>]*lang="${lang}"`), `${localized} must declare its content language`);
    if (/^\/(services|schemes)\/categor(?:y\/|ies$)/.test(path)) {
      const photoPaths = new Set([...html.matchAll(/(?:%2F|\/)images(?:%2F|\/)categories(?:%2F|\/)([a-z-]+\.jpg)/g)].map((match) => match[1]));
      const expected = path.endsWith("/categories") ? categories(path.startsWith("/services/") ? services : schemes).length : 1;
      assert.equal(photoPaths.size, expected, `${localized} must render a distinct photo for every category shown`);
    }
    if (path === "/services/income-certificate") assert.ok(html.includes(lang === "ta" ? "வருமானச் சான்றிதழ்" : "Income Certificate"));
    checked++;
  }
  for (const path of ["/services/not-a-real-service", "/schemes/category/not-a-category", "/life-events/not-an-event", "/missing-page"]) {
    const response = await fetch(new URL(prefix + path, baseUrl), { redirect: "manual" });
    assert.equal(response.status, 404, `${prefix + path} must return 404`);
    checked++;
  }
  const query = new URLSearchParams({ q: "கல்லூரி கட்டணம்", type: "scheme" });
  const html = await (await fetch(new URL(`${prefix}/search?${query}`, baseUrl))).text();
  assert.ok(html.includes(`${prefix}/schemes/first-graduate`), `${lang} search must resolve Tamil queries`);
  checked++;
}
const englishAlias = await fetch(new URL("/en/services", baseUrl), { redirect: "manual" });
assert.equal(englishAlias.status, 200, "Internal English locale destination must not redirect into a loop");
console.log(`Verified ${checked + 1} bilingual routes, search responses and missing-page statuses.`);
