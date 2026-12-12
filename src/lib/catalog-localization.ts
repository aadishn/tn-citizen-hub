import type { Service, Scheme, LifeEvent } from "../types/content";
import type { Locale } from "./i18n";

interface ServiceTranslation {
  name: string; description: string; department: string;
  documents: string[]; keywords: string[]; officialPortal: { name: string };
}
interface SchemeTranslation {
  name: string; benefit: string; beneficiary: string;
  eligibility: string[]; documents: string[]; keywords: string[]; officialPortal: { name: string };
}
export interface TamilTranslations {
  services: Record<string, ServiceTranslation>;
  schemes: Record<string, SchemeTranslation>;
  lifeEvents: Record<string, { title: string; description: string }>;
  categories: Record<string, string>;
}

export function createLocalizedCatalog(
  content: { services: Service[]; schemes: Scheme[]; lifeEvents: LifeEvent[] },
  tamil: TamilTranslations,
) {
  const { services: servicesData, schemes: schemesData, lifeEvents: lifeEventsData } = content;
  const serviceTranslations = tamil.services;
  const schemeTranslations = tamil.schemes;
  const lifeEventTranslations = tamil.lifeEvents;
  const categories = tamil.categories;
  function getServices(locale: Locale): Service[] {
    return servicesData.map((service) => {
      const translation = serviceTranslations[service.id];
      const keywords = [...service.keywords, service.name, translation.name, ...translation.keywords];
      return locale === "ta" ? {
        ...service, ...translation, keywords,
        officialPortal: { ...service.officialPortal, name: translation.officialPortal.name },
      } : { ...service, keywords };
    });
  }

  function getSchemes(locale: Locale): Scheme[] {
    return schemesData.map((scheme) => {
      const translation = schemeTranslations[scheme.id];
      const keywords = [...scheme.keywords, scheme.name, translation.name, ...translation.keywords];
      return locale === "ta" ? {
        ...scheme, ...translation, keywords,
        officialPortal: { ...scheme.officialPortal, name: translation.officialPortal.name },
      } : { ...scheme, keywords };
    });
  }

  function getLifeEvents(locale: Locale): (LifeEvent & { keywords: string[] })[] {
    return lifeEventsData.map((event) => {
      const translation = lifeEventTranslations[event.id];
      return { ...event, ...(locale === "ta" ? translation : {}), keywords: [event.title, translation.title] };
    });
  }

  function getCategoryLabel(locale: Locale, category: string): string {
    return locale === "ta" ? categories[category] ?? category : category;
  }
  return { getServices, getSchemes, getLifeEvents, getCategoryLabel };
}
