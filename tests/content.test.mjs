import assert from "node:assert/strict";
import test from "node:test";
import { validateContent, validateTranslations } from "../scripts/content-validation.mjs";

function fixture() {
  return {
    services: [{
      id: "income-certificate", slug: "income-certificate", name: "Income Certificate", category: "Certificates",
      department: "Revenue Department", routingType: "state", description: "Proof of annual income.",
      documents: ["Address proof"], keywords: ["income"], officialPortal: { name: "e-Sevai", url: "https://www.tnesevai.tn.gov.in" },
      lastVerified: "2026-06-02", status: "partial",
    }],
    schemes: [{
      id: "education-support", slug: "education-support", name: "Education Support", category: "Education",
      beneficiary: "Students", eligibility: [], benefit: "Support for eligible students.", documents: [], keywords: ["college"],
      officialPortal: { name: "Tamil Nadu", url: "https://www.tn.gov.in" }, lastVerified: "2024-02-29", priority: "high",
    }],
    lifeEvents: [{ id: "college", slug: "college", title: "Going to College", description: "Prepare for college.", services: ["income-certificate"], schemes: ["education-support"] }],
    intents: [{ query: "income proof", targetType: "service", targetId: "income-certificate" }],
    featuredServices: ["income-certificate"], featuredSchemes: ["education-support"],
  };
}

test("accepts complete content, empty document lists, and leap-day dates", () => {
  assert.deepEqual(validateContent(fixture()), []);
});

test("catches dangling life-event, intent, and featured references", () => {
  const data = fixture();
  data.lifeEvents[0].services.push("missing-service");
  data.intents[0].targetId = "missing-intent";
  data.featuredSchemes.push("missing-scheme");
  const errors = validateContent(data);
  assert.ok(errors.some((error) => error.includes("lifeEvents[0].services: unknown reference \"missing-service\"")));
  assert.ok(errors.some((error) => error.includes("intents[0].targetId: unknown service \"missing-intent\"")));
  assert.ok(errors.some((error) => error.includes("featuredSchemes: unknown reference \"missing-scheme\"")));
});

test("rejects duplicate IDs, slugs, references, and normalized intent queries", () => {
  const data = fixture();
  data.services.push(structuredClone(data.services[0]));
  data.lifeEvents[0].services.push("income-certificate");
  data.intents.push({ ...data.intents[0], query: "  INCOME   PROOF " });
  const errors = validateContent(data);
  for (const path of ["services.id", "services.slug", "lifeEvents[0].services", "intents.query"]) {
    assert.ok(errors.some((error) => error.startsWith(`${path}: duplicate value`)), path);
  }
});

test("rejects non-HTTPS portals, credentials in URLs, and invalid calendar dates", () => {
  const data = fixture();
  data.services[0].officialPortal.url = "javascript:alert(1)";
  data.services[0].lastVerified = "2026-02-30";
  data.schemes[0].officialPortal.url = "https://user:password@example.com";
  data.schemes[0].lastVerified = "2026-2-01";
  const errors = validateContent(data);
  assert.equal(errors.filter((error) => error.includes("absolute HTTPS URL")).length, 2);
  assert.equal(errors.filter((error) => error.includes("real date")).length, 2);
});

test("validates optional service source URLs with the portal HTTPS rules", () => {
  const data = fixture();
  data.services[0].sourceUrl = "https://www.tn.gov.in/information";
  assert.deepEqual(validateContent(data), []);
  for (const value of ["http://www.tn.gov.in", "/information", "https://user:password@example.com", "", null, 123]) {
    data.services[0].sourceUrl = value;
    assert.ok(validateContent(data).includes("services[0].sourceUrl: must be an absolute HTTPS URL without credentials"), String(value));
  }
});

test("reports malformed records and missing fields instead of throwing", () => {
  const data = fixture();
  data.services = [null, { id: "INVALID ID", slug: "categories", documents: [""], keywords: "income", officialPortal: null }];
  data.schemes = "not an array";
  const errors = validateContent(data);
  for (const path of ["services[0]", "services[1].name", "services[1].id", "services[1].slug", "services[1].documents[0]", "services[1].keywords", "services[1].officialPortal", "schemes"]) {
    assert.ok(errors.some((error) => error.startsWith(`${path}:`)), path);
  }
});

test("reports malformed top-level content and absent collections", () => {
  for (const value of [null, undefined, [], "invalid"]) {
    assert.deepEqual(validateContent(value), ["content: must be an object containing the content collections"]);
  }
  const errors = validateContent({});
  for (const path of ["services", "schemes", "lifeEvents", "intents", "featuredServices", "featuredSchemes"]) {
    assert.ok(errors.some((error) => error.startsWith(`${path}: must be an array`)), path);
  }
});

test("rejects category URL collisions, invalid enums, and empty guides", () => {
  const data = fixture();
  data.services.push({ ...data.services[0], id: "second", slug: "second", category: "CERTIFICATES", status: "unknown", routingType: "unknown" });
  data.lifeEvents[0].services = [];
  data.lifeEvents[0].schemes = [];
  data.schemes[0].priority = "urgent";
  const errors = validateContent(data);
  assert.ok(errors.some((error) => error.includes("same category URL")));
  for (const field of ["status", "routingType", "priority"]) assert.ok(errors.some((error) => error.includes(`.${field}: must be one of:`)));
  assert.ok(errors.some((error) => error.includes("must link to at least one service or scheme")));
});

function translationFixture() {
  return {
    services: {
      "income-certificate": { name: "வருமானச் சான்றிதழ்", description: "வருமானத்திற்கான சான்று.", department: "வருவாய்த் துறை", documents: ["முகவரிச் சான்று"], keywords: ["வருமானம்", "வருமானச் சான்று"], officialPortal: { name: "இ-சேவை" } },
    },
    schemes: {
      "education-support": { name: "கல்வி உதவி", benefit: "தகுதியுள்ள மாணவர்களுக்கு உதவி.", beneficiary: "மாணவர்கள்", eligibility: [], documents: [], keywords: ["கல்லூரி"], officialPortal: { name: "தமிழ்நாடு" } },
    },
    lifeEvents: { college: { title: "கல்லூரியில் சேருதல்", description: "கல்லூரிக்குத் தயாராகுங்கள்." } },
    categories: { Certificates: "சான்றிதழ்கள்", Education: "கல்வி" },
  };
}

test("accepts complete translations with extra discovery keywords and unchanged canonical content", () => {
  const data = fixture();
  const before = structuredClone(data);
  assert.deepEqual(validateTranslations(translationFixture(), data), []);
  assert.deepEqual(validateContent({ ...data, translations: translationFixture() }), []);
  assert.deepEqual(data, before);
});

test("rejects missing or stale translation IDs and categories", () => {
  const translations = translationFixture();
  delete translations.services["income-certificate"];
  translations.lifeEvents.old = { title: "பழையது", description: "பழைய பதிவு" };
  delete translations.categories.Education;
  const errors = validateTranslations(translations, fixture());
  assert.ok(errors.includes("translations.services.income-certificate: missing translation"));
  assert.ok(errors.some((error) => error.startsWith("translations.lifeEvents.old: unknown translation key")));
  assert.ok(errors.includes("translations.categories.Education: missing translation"));
});

test("requires translated field types and preserves policy-list completeness", () => {
  const translations = translationFixture();
  const service = translations.services["income-certificate"];
  service.name = "";
  service.documents = [];
  service.keywords = [];
  translations.schemes["education-support"].eligibility = "invalid";
  const errors = validateTranslations(translations, fixture());
  for (const field of ["name", "documents", "keywords"]) {
    assert.ok(errors.some((error) => error.startsWith(`translations.services.income-certificate.${field}:`)), field);
  }
  assert.ok(errors.some((error) => error.startsWith("translations.schemes.education-support.eligibility: must be an array")));
  assert.ok(validateTranslations(null, fixture()).includes("translations: must be an object of translations"));
});

test("prevents translated records from overriding URLs, review dates or policy metadata", () => {
  const translations = translationFixture();
  const service = translations.services["income-certificate"];
  service.officialPortal.url = "https://different.example/";
  service.lastVerified = "2026-12-05";
  translations.schemes["education-support"].priority = "high";
  const errors = validateTranslations(translations, fixture());
  for (const path of ["translations.services.income-certificate.officialPortal.url", "translations.services.income-certificate.lastVerified", "translations.schemes.education-support.priority"]) {
    assert.ok(errors.some((error) => error.startsWith(`${path}: unknown translation key`)), path);
  }
});
