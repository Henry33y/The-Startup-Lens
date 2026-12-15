// Tags drive peer matching and "looking for" filters. The list is fixed so the
// frontend, API validation, and DB enum stay in sync.
export const LOOKING_FOR_TAGS = [
  "Co-founder",
  "Feedback",
  "Beta Testers",
  "Technical Collaborator",
  "Early Users",
  "Design Partner",
] as const;

export type LookingForTag = (typeof LOOKING_FOR_TAGS)[number];
