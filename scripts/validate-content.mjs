import { readFile } from "node:fs/promises";
import { validateContent } from "./content-validation.mjs";

async function readData(name) {
  return JSON.parse(await readFile(new URL(`../src/data/${name}.json`, import.meta.url), "utf8"));
}

try {
  const [services, schemes, lifeEvents, intents, featured, translations] = await Promise.all([
    readData("services"), readData("schemes"), readData("life-events"), readData("intent-mapping"), readData("featured"), readData("translations/ta"),
  ]);
  const errors = validateContent({ services, schemes, lifeEvents, intents, ...featured, translations });
  if (errors.length) {
    console.error(`Content validation failed (${errors.length} issues):\n${errors.map((error) => `- ${error}`).join("\n")}`);
    process.exitCode = 1;
  } else {
    console.log(`Content and Tamil translations valid: ${services.length} services, ${schemes.length} schemes, ${lifeEvents.length} life events.`);
  }
} catch (error) {
  console.error(`Unable to validate content: ${error.message}`);
  process.exitCode = 1;
}
