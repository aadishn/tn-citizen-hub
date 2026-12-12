import test from "node:test";
import assert from "node:assert/strict";
import { localizedHref, stripLocale, getLocaleFromPath, formatReviewDate } from "../src/lib/i18n.ts";

test("English paths remain stable and Tamil paths are idempotent", () => {
  for (const path of ["/services", "/schemes/first-graduate", "/life-events/buying-property"]) {
    assert.equal(localizedHref("en", path), path);
    assert.equal(localizedHref("ta", path), `/ta${path}`);
    assert.equal(localizedHref("ta", `/ta${path}`), `/ta${path}`);
    assert.equal(localizedHref("en", `/ta${path}`), path);
    assert.equal(localizedHref("en", `/en${path}`), path);
  }
});

test("language links preserve query parameters and handle root paths", () => {
  assert.equal(localizedHref("ta", "/search?q=college+fees&type=scheme"), "/ta/search?q=college+fees&type=scheme");
  assert.equal(localizedHref("en", "/ta/search?q=income&q=college"), "/search?q=income&q=college");
  assert.equal(localizedHref("ta", "/"), "/ta");
  assert.equal(localizedHref("en", "/ta"), "/");
  assert.equal(localizedHref("ta", "/?q=x"), "/ta?q=x");
});

test("locale detection uses complete path segments", () => {
  assert.equal(getLocaleFromPath("/ta/services"), "ta");
  assert.equal(getLocaleFromPath("/tamil"), "en");
  assert.equal(stripLocale("/tamil/services"), "/tamil/services");
  assert.equal(stripLocale("/en"), "/");
});

test("review dates use locale-aware UTC formatting", () => {
  assert.match(formatReviewDate("2026-12-05", "en"), /2026/);
  assert.match(formatReviewDate("2026-12-05", "ta"), /2026/);
  assert.notEqual(formatReviewDate("2026-12-05", "ta"), formatReviewDate("2026-12-05", "en"));
});
