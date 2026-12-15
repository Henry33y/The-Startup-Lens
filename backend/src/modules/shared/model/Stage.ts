// Shared lifecycle stage used by both builders and startups. Kept as a union
// (not an enum) so the values stay identical to the frontend/API contract.
export const STAGES = ["Idea", "MVP", "Launched"] as const;

export type Stage = (typeof STAGES)[number];
