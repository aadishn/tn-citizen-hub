import Fuse from "fuse.js";
import type { SearchResult } from "../types/search";

interface SearchDocument extends SearchResult {
  category: string;
  keywords: string[];
}

interface SearchCatalog {
  services: { id: string; slug: string; name: string; description: string; category: string; keywords: string[] }[];
  schemes: { id: string; slug: string; name: string; benefit: string; category: string; keywords: string[]; beneficiary: string }[];
  lifeEvents: { id: string; slug: string; title: string; description: string; keywords?: string[] }[];
  intents: { query: string; targetType: string; targetId: string }[];
}

export function normalizeSearchQuery(value: string): string {
  return value.normalize("NFKC").trim().replace(/\s+/gu, " ").slice(0, 200);
}

export function createSearch({ services, schemes, lifeEvents, intents }: SearchCatalog) {
  const documents: SearchDocument[] = [
    ...services.map((item) => ({
      id: item.id, slug: item.slug, name: item.name, description: item.description,
      type: "service" as const, category: item.category, keywords: item.keywords,
    })),
    ...schemes.map((item) => ({
      id: item.id, slug: item.slug, name: item.name, description: item.benefit,
      type: "scheme" as const, category: item.category, keywords: [...item.keywords, item.beneficiary],
    })),
    ...lifeEvents.map((item) => ({
      id: item.id, slug: item.slug, name: item.title, description: item.description,
      type: "life-event" as const, category: "Life Events", keywords: item.keywords ?? [],
    })),
  ];

  // One index keeps relevance scores comparable across content types.
  const fuse = new Fuse(documents, {
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
    includeScore: true,
    keys: [
      { name: "name", weight: 5 },
      { name: "keywords", weight: 4 },
      { name: "category", weight: 2 },
      { name: "description", weight: 1 },
    ],
  });
  const byId = new Map(documents.map((item) => [`${item.type}:${item.id}`, item]));
  // Repeated keyword hits must not outrank a much closer title match.
  const titles = new Fuse(documents, {
    keys: ["name"], threshold: 0.35, ignoreLocation: true, includeScore: true,
  });

  return function searchAll(query: string): SearchResult[] {
    const normalized = normalizeSearchQuery(query).toLowerCase();
    if (!normalized) return [];
    const titleScores = new Map(titles.search(normalized).map(({ item, score }) => [
      `${item.type}:${item.id}`, score ?? 1,
    ]));
    const matches = new Map(fuse.search(normalized).map(({ item, score }) => [
      `${item.type}:${item.id}`, { item, score: titleScores.get(`${item.type}:${item.id}`) ?? 1 + (score ?? 1) },
    ]));

    for (const intent of intents) {
      const phrase = normalizeSearchQuery(intent.query).toLowerCase();
      if (!phrase || !` ${normalized} `.includes(` ${phrase} `)) continue;
      const key = `${intent.targetType}:${intent.targetId}`;
      const item = byId.get(key);
      if (item) matches.set(key, { item, score: -1 });
    }

    return [...matches.values()]
      .sort((a, b) => {
        const aScore = a.item.name.toLowerCase() === normalized ? -2 : a.score;
        const bScore = b.item.name.toLowerCase() === normalized ? -2 : b.score;
        return aScore - bScore || a.item.name.localeCompare(b.item.name, "en");
      })
      .map(({ item: { id, slug, name, type, description } }) => ({ id, slug, name, type, description }));
  };
}

export function getSearchResultHref(result: Pick<SearchResult, "type" | "slug">, locale: "en" | "ta" = "en"): string {
  const base = { service: "services", scheme: "schemes", "life-event": "life-events" }[result.type];
  return `${locale === "ta" ? "/ta" : ""}/${base}/${result.slug}`;
}
