// Embedded founder summary shown on startup cards/details. This mirrors the
// frontend shape; the relational source of truth remains Builder/User records.
export type StartupFounder = {
  name: string;
  role: string;
  avatarUrl: string;
};
