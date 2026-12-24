export type BuildLogType = "milestone" | "update" | "launch";

// Shared between the dashboard form and the timeline API client so the log
// type union has one source of truth.
export const BUILD_LOG_TYPES: readonly BuildLogType[] = [
  "milestone",
  "update",
  "launch",
];
