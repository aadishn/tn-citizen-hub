import services from "@/data/services.json";
import schemes from "@/data/schemes.json";
import lifeEvents from "@/data/life-events.json";
import intents from "@/data/intent-mapping.json";
import { createSearch } from "./search-engine";

export const searchAll = createSearch({ services, schemes, lifeEvents, intents });
