import intents from "@/data/intent-mapping.json";
import { createSearch } from "./search-engine";
import { getServices, getSchemes, getLifeEvents } from "./localized-content";
import type { Locale } from "./i18n";

const engines = Object.fromEntries((["en", "ta"] as const).map((locale) => [locale,
  createSearch({ services: getServices(locale), schemes: getSchemes(locale), lifeEvents: getLifeEvents(locale), intents }),
]));

export function searchAll(query: string, locale: Locale = "en") {
  return engines[locale](query);
}
