import { message, type Locale } from "./i18n";

export function getRoutingLabel(routingType: string, locale: Locale = "en"): string {
  switch (routingType) {
    case "national": return message(locale, "National Service", "தேசிய சேவை");
    case "state": return message(locale, "Tamil Nadu State Service", "தமிழ்நாடு அரசுச் சேவை");
    case "district": return message(locale, "District-Specific Service", "மாவட்ட அளவிலான சேவை");
    case "localBody": return message(locale, "Local Body Service", "உள்ளாட்சிச் சேவை");
    default: return routingType;
  }
}
