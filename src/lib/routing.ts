export function getRoutingLabel(
  routingType: string
): string {
  switch (routingType) {
    case "national":
      return "National Service";

    case "state":
      return "Tamil Nadu State Service";

    case "district":
      return "District-Specific Service";

    case "localBody":
      return "Local Body Service";

    default:
      return routingType;
  }
}