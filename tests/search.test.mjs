import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createSearch, getSearchResultHref, normalizeSearchQuery } from "../src/lib/search-engine.ts";

const readData = async (file) => JSON.parse(await readFile(new URL(`../src/data/${file}.json`, import.meta.url), "utf8"));
const [services, schemes, lifeEvents, intents] = await Promise.all(["services", "schemes", "life-events", "intent-mapping"].map(readData));
const search = createSearch({ services, schemes, lifeEvents, intents });

test("empty input returns no results; input is normalized and bounded", () => {
  assert.deepEqual(search("  \n "), []);
  assert.equal(normalizeSearchQuery("  income\n  proof  "), "income proof");
  assert.equal(normalizeSearchQuery("x".repeat(500)).length, 200);
});

test("every maintained intent leads with its intended result", () => {
  for (const intent of intents) {
    const result = search(`  ${intent.query.toUpperCase()}  `)[0];
    assert.equal(result?.id, intent.targetId, intent.query);
    assert.equal(result?.type, intent.targetType, intent.query);
  }
});

test("intent phrases embedded in a request resolve without duplicate results", () => {
  const results = search("I need help with college fees");
  assert.equal(results[0]?.id, "first-graduate");
  assert.equal(new Set(results.map((result) => `${result.type}:${result.id}`)).size, results.length);
});

test("exact scheme titles rank before weaker service matches", () => {
  assert.equal(search("PM-KISAN")[0]?.id, "pm-kisan");
  assert.equal(search("Naan Mudhalvan")[0]?.type, "scheme");
});

test("fuzzy typos remain searchable and unrelated strings return no results", () => {
  assert.equal(search("incom certificat")[0]?.id, "income-certificate");
  assert.deepEqual(search("zxqvjk987zxqvjk"), []);
});

test("life events are discoverable and route to their own detail pages", () => {
  const result = search("going to college")[0];
  assert.equal(result?.type, "life-event");
  assert.equal(getSearchResultHref(result), "/life-events/going-to-college");
  assert.equal(getSearchResultHref({ type: "service", slug: "property-tax" }), "/services/property-tax");
  assert.equal(getSearchResultHref({ type: "scheme", slug: "pm-kisan" }), "/schemes/pm-kisan");
});
