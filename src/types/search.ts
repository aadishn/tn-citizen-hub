export interface SearchResult {
  id: string;
  slug: string;
  name: string;
  type: "service" | "scheme" | "life-event";
  description: string;
}