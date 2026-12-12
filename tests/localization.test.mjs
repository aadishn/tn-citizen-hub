import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createLocalizedCatalog } from "../src/lib/catalog-localization.ts";
import { createSearch } from "../src/lib/search-engine.ts";

const readData = async (name) => JSON.parse(await readFile(new URL(`../src/data/${name}.json`, import.meta.url), "utf8"));
const [services, schemes, lifeEvents, tamil, intents] = await Promise.all(["services", "schemes", "life-events", "translations/ta", "intent-mapping"].map(readData));
const catalog = createLocalizedCatalog({ services, schemes, lifeEvents }, tamil);

for (const locale of ["en", "ta"]) {
  test(`${locale} catalog preserves identifiers, routes, review dates and official destinations`, () => {
    for (const [original, localized] of [[services, catalog.getServices(locale)], [schemes, catalog.getSchemes(locale)]]) {
      for (const [index, record] of localized.entries()) {
        const canonical = original[index];
        assert.equal(record.id, canonical.id);
        assert.equal(record.slug, canonical.slug);
        assert.equal(record.category, canonical.category);
        assert.equal(record.lastVerified, canonical.lastVerified);
        assert.equal(record.officialPortal.url, canonical.officialPortal.url);
        assert.equal(record.documents.length, canonical.documents.length);
        if (locale === "ta") assert.match(record.description ?? record.benefit, /[\u0B80-\u0BFF]/u);
      }
    }
    assert.deepEqual(catalog.getLifeEvents(locale).map(({ services, schemes }) => ({ services, schemes })), lifeEvents.map(({ services, schemes }) => ({ services, schemes })));
  });

  test(`${locale} search accepts Tamil and English phrases and returns the selected display language`, () => {
    const search = createSearch({ services: catalog.getServices(locale), schemes: catalog.getSchemes(locale), lifeEvents: catalog.getLifeEvents(locale), intents });
    for (const [query, expectedId] of [["வருமானச் சான்றிதழ்", "income-certificate"], ["income certificate", "income-certificate"], ["கல்லூரி கட்டணம்", "first-graduate"], ["college fees", "first-graduate"], ["வீட்டு வரி", "property-tax"]]) {
      const first = search(query)[0];
      assert.equal(first?.id, expectedId, query);
      const record = first.type === "service" ? catalog.getServices(locale).find((item) => item.id === first.id) : catalog.getSchemes(locale).find((item) => item.id === first.id);
      assert.equal(first.name, record.name);
    }
    assert.equal(search("going to college")[0]?.id, "going-to-college");
    assert.equal(search(tamil.lifeEvents["going-to-college"].title)[0]?.id, "going-to-college");
  });
}

test("Tamil category labels are translated without changing canonical categories", () => {
  for (const category of new Set([...services, ...schemes].map((item) => item.category))) {
    assert.equal(catalog.getCategoryLabel("en", category), category);
    assert.equal(catalog.getCategoryLabel("ta", category), tamil.categories[category]);
    assert.notEqual(catalog.getCategoryLabel("ta", category), category);
  }
});
