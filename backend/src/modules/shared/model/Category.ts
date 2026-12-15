// Startup sector taxonomy. The literal list doubles as runtime validation input
// so the API can reject unknown categories without duplicating strings.
export const CATEGORIES = [
  "AI",
  "Fintech",
  "Health",
  "Agriculture",
  "Climate",
  "EdTech",
  "E-Commerce",
] as const;

export type Category = (typeof CATEGORIES)[number];
