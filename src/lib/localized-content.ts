import { notFound } from "next/navigation";
import services from "@/data/services.json";
import schemes from "@/data/schemes.json";
import lifeEvents from "@/data/life-events.json";
import tamil from "@/data/translations/ta.json";
import type { Service, Scheme } from "@/types/content";
import { isLocale, type Locale } from "./i18n";
import { createLocalizedCatalog } from "./catalog-localization";

export function requireLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}

export const { getServices, getSchemes, getLifeEvents, getCategoryLabel } = createLocalizedCatalog({
  services: services as Service[], schemes: schemes as Scheme[], lifeEvents,
}, tamil);
