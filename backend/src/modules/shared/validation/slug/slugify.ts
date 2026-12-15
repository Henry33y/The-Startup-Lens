// Slugs are generated from display names only when the caller omits an explicit
// slug. Keeping that fallback here prevents every create endpoint from inventing
// its own URL-safe normalization rules.
export const slugify = (value: string): string => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};
