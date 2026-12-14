export type RoutingType =
  | "national"
  | "state"
  | "district"
  | "localBody";

export interface Service {
  id: string;
  slug: string;
  name: string;
  category: string;
  department: string;
  routingType: RoutingType;
  description: string;
  documents: string[];
  keywords: string[];
  officialPortal: {
    name: string;
    url: string;
  };
  lastVerified: string;
  status: "verified" | "partial" | "deprecated";
  sourceUrl?: string;
}

export interface Scheme {
  id: string;
  slug: string;
  name: string;
  category: string;
  beneficiary: string;
  eligibility: string[];
  benefit: string;
  documents: string[];
  keywords: string[];
  officialPortal: {
    name: string;
    url: string;
  };
  lastVerified: string;
  priority: "high" | "medium" | "low";
  sourceUrl?: string;
}

export interface LifeEvent {
  id: string;
  slug: string;
  title: string;
  description: string;
  services: string[];
  schemes: string[];
}
