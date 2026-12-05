export function slugifyCategory(
  category: string
): string {
  return category
    .toLowerCase()
    .replace(/\s+/g, "-");
}

export function unslugifyCategory(
  slug: string
): string {
  return slug
    .split("-")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1)
    )
    .join(" ");
}