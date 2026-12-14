const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const isText = (value) => typeof value === "string" && value.trim().length > 0;
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Validate editorial records without making network requests or claiming factual verification. */
export function validateContent(content) {
  if (!isRecord(content)) return ["content: must be an object containing the content collections"];
  const errors = [];
  const report = (path, message) => errors.push(`${path}: ${message}`);

  function text(value, path) {
    if (!isText(value)) report(path, "must be a non-empty string");
  }

  function strings(value, path) {
    if (!Array.isArray(value)) {
      report(path, "must be an array of strings");
      return [];
    }
    value.forEach((item, index) => text(item, `${path}[${index}]`));
    return value.filter(isText);
  }

  function records(value, path) {
    if (!Array.isArray(value)) {
      report(path, "must be an array of records");
      return [];
    }
    return value.flatMap((record, index) => {
      if (!isRecord(record)) {
        report(`${path}[${index}]`, "must be an object");
        return [];
      }
      return [{ record, path: `${path}[${index}]` }];
    });
  }

  function choice(value, choices, path) {
    if (!choices.includes(value)) report(path, `must be one of: ${choices.join(", ")}`);
  }

  function unique(values, path) {
    const seen = new Set();
    values.forEach((value) => {
      if (seen.has(value)) report(path, `duplicate value "${value}"`);
      seen.add(value);
    });
  }

  function date(value, path) {
    const parsed = typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
      ? new Date(`${value}T00:00:00.000Z`)
      : null;
    if (!parsed || Number.isNaN(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== value) {
      report(path, "must be a real date in YYYY-MM-DD format");
    }
  }

  function httpsUrl(value, path) {
    try {
      if (typeof value !== "string") throw new Error();
      const url = new URL(value);
      if (url.protocol !== "https:" || !url.hostname || url.username || url.password) throw new Error();
    } catch {
      report(path, "must be an absolute HTTPS URL without credentials");
    }
  }

  function portal(value, path) {
    if (!isRecord(value)) {
      report(path, "must contain a name and HTTPS URL");
      return;
    }
    text(value.name, `${path}.name`);
    httpsUrl(value.url, `${path}.url`);
  }

  const services = records(content.services, "services");
  const schemes = records(content.schemes, "schemes");
  const lifeEvents = records(content.lifeEvents, "lifeEvents");
  const intents = records(content.intents, "intents");

  for (const [name, entries] of [["services", services], ["schemes", schemes], ["lifeEvents", lifeEvents]]) {
    for (const { record, path } of entries) {
      for (const field of ["id", "slug"]) {
        if (typeof record[field] !== "string" || !slugPattern.test(record[field])) {
          report(`${path}.${field}`, "must use lowercase letters, numbers and single hyphens");
        }
      }
      if (name !== "lifeEvents" && ["category", "categories"].includes(record.slug)) {
        report(`${path}.slug`, `"${record.slug}" is reserved for a category route`);
      }
    }
    for (const field of ["id", "slug"]) {
      unique(entries.map(({ record }) => record[field]).filter(isText), `${name}.${field}`);
    }
  }

  for (const entries of [services, schemes]) {
    const categories = new Map();
    for (const { record, path } of entries) {
      for (const field of ["name", "category"]) text(record[field], `${path}.${field}`);
      for (const field of ["documents", "keywords"]) strings(record[field], `${path}.${field}`);
      portal(record.officialPortal, `${path}.officialPortal`);
      if (Object.hasOwn(record, "sourceUrl")) httpsUrl(record.sourceUrl, `${path}.sourceUrl`);
      date(record.lastVerified, `${path}.lastVerified`);
      if (isText(record.category)) {
        const slug = record.category.toLowerCase().replace(/\s+/g, "-");
        const previous = categories.get(slug);
        if (previous && previous !== record.category) {
          report(`${path}.category`, `"${record.category}" and "${previous}" resolve to the same category URL`);
        }
        categories.set(slug, record.category);
      }
    }
  }

  for (const { record, path } of services) {
    for (const field of ["department", "description"]) text(record[field], `${path}.${field}`);
    choice(record.routingType, ["national", "state", "district", "localBody"], `${path}.routingType`);
    choice(record.status, ["verified", "partial", "deprecated"], `${path}.status`);
  }
  for (const { record, path } of schemes) {
    for (const field of ["beneficiary", "benefit"]) text(record[field], `${path}.${field}`);
    strings(record.eligibility, `${path}.eligibility`);
    choice(record.priority, ["high", "medium", "low"], `${path}.priority`);
  }

  const serviceIds = new Set(services.map(({ record }) => record.id));
  const schemeIds = new Set(schemes.map(({ record }) => record.id));
  function references(value, validIds, path) {
    const ids = strings(value, path);
    unique(ids, path);
    for (const id of ids) {
      if (!validIds.has(id)) report(path, `unknown reference "${id}"`);
    }
  }

  for (const { record, path } of lifeEvents) {
    for (const field of ["title", "description"]) text(record[field], `${path}.${field}`);
    references(record.services, serviceIds, `${path}.services`);
    references(record.schemes, schemeIds, `${path}.schemes`);
    if (Array.isArray(record.services) && Array.isArray(record.schemes) && !record.services.length && !record.schemes.length) {
      report(path, "must link to at least one service or scheme");
    }
  }

  const intentQueries = [];
  for (const { record, path } of intents) {
    text(record.query, `${path}.query`);
    if (isText(record.query)) intentQueries.push(record.query.trim().toLowerCase().replace(/\s+/g, " "));
    choice(record.targetType, ["service", "scheme"], `${path}.targetType`);
    text(record.targetId, `${path}.targetId`);
    const targetIds = record.targetType === "service" ? serviceIds : record.targetType === "scheme" ? schemeIds : null;
    if (targetIds && !targetIds.has(record.targetId)) report(`${path}.targetId`, `unknown ${record.targetType} "${record.targetId}"`);
  }
  unique(intentQueries, "intents.query");
  references(content.featuredServices, serviceIds, "featuredServices");
  references(content.featuredSchemes, schemeIds, "featuredSchemes");
  if (Object.hasOwn(content, "translations")) errors.push(...validateTranslations(content.translations, content));

  return errors;
}

/** Enforce translation coverage and prevent translations from replacing canonical policy metadata. */
export function validateTranslations(translations, content) {
  if (!isRecord(content)) return ["translations: canonical content must be an object"];
  const errors = [];
  const report = (path, message) => errors.push(`${path}: ${message}`);
  function keys(value, expected, path) {
    if (!isRecord(value)) {
      report(path, "must be an object of translations");
      return false;
    }
    for (const key of expected) {
      if (!Object.hasOwn(value, key)) report(`${path}.${key}`, "missing translation");
    }
    for (const key of Object.keys(value)) {
      if (!expected.includes(key)) report(`${path}.${key}`, "unknown translation key; keep IDs, URLs and review metadata in canonical content");
    }
    return true;
  }
  function text(value, path) {
    if (!isText(value)) report(path, "must be a non-empty translated string");
  }
  function list(value, original, path, matchCount) {
    if (!Array.isArray(value)) {
      report(path, "must be an array of translated strings");
      return;
    }
    value.forEach((item, index) => text(item, `${path}[${index}]`));
    if (Array.isArray(original)) {
      if (matchCount && value.length !== original.length) report(path, "must match the canonical list length; translate items in the same order");
      if (!matchCount && original.length > 0 && value.length === 0) report(path, "must include translated search keywords");
    }
  }

  if (!keys(translations, ["services", "schemes", "lifeEvents", "categories"], "translations")) return errors;
  for (const [collection, textFields, listFields] of [
    ["services", ["name", "description", "department"], ["documents", "keywords"]],
    ["schemes", ["name", "benefit", "beneficiary"], ["eligibility", "documents", "keywords"]],
    ["lifeEvents", ["title", "description"], []],
  ]) {
    const originals = Array.isArray(content[collection]) ? content[collection].filter(isRecord) : [];
    const ids = originals.map((record) => record.id).filter(isText);
    const dictionary = translations[collection];
    if (!keys(dictionary, ids, `translations.${collection}`)) continue;
    for (const original of originals) {
      if (!Object.hasOwn(dictionary, original.id)) continue;
      const translated = dictionary[original.id];
      const path = `translations.${collection}.${original.id}`;
      const hasPortal = collection !== "lifeEvents";
      if (!keys(translated, [...textFields, ...listFields, ...(hasPortal ? ["officialPortal"] : [])], path)) continue;
      for (const field of textFields) text(translated[field], `${path}.${field}`);
      for (const field of listFields) list(translated[field], original[field], `${path}.${field}`, field !== "keywords");
      if (hasPortal && keys(translated.officialPortal, ["name"], `${path}.officialPortal`)) text(translated.officialPortal.name, `${path}.officialPortal.name`);
    }
  }
  const categories = [...new Set(["services", "schemes"].flatMap((collection) => Array.isArray(content[collection]) ? content[collection] : [])
    .filter(isRecord).map((record) => record.category).filter(isText))];
  if (keys(translations.categories, categories, "translations.categories")) {
    for (const category of categories) text(translations.categories[category], `translations.categories.${category}`);
  }
  return errors;
}
