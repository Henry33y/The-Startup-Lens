export const STAGE_FILTERS = ["All", "Idea", "MVP", "Launched"] as const;

export type StageFilter = (typeof STAGE_FILTERS)[number];

export const ALL_FILTER = "All";
