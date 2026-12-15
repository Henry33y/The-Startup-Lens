// Journey entries capture public build progress. The type drives timeline iconography
// and filtering on the builder profile.
export const JOURNEY_TYPES = ["milestone", "update", "launch"] as const;

export type JourneyType = (typeof JOURNEY_TYPES)[number];
