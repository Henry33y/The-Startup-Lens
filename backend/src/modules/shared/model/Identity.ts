// Shared identity primitives used across tables/models. Keeping them here avoids
// drifting ID/timestamp types between modules.
export type Uuid = string;

export type IsoDateTimeString = string;
