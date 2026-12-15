// Metrics are intentionally loose key/value strings because founders report
// different signals (MRR, users, growth) and the UI renders them as labels.
export type StartupMetrics = Record<string, string>;
