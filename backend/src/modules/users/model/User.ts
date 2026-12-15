import type { IsoDateTimeString, Uuid } from "../../shared/model/Identity.js";

export const USER_PROVIDERS = ["email", "google"] as const;
export type AuthProvider = (typeof USER_PROVIDERS)[number];

export const USER_ROLES = ["builder", "admin"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export type User = {
  id: Uuid;
  email: string;
  // Null for OAuth accounts because there is no local password to verify.
  passwordHash: string | null;
  displayName: string;
  provider: AuthProvider;
  role: UserRole;
  createdAt: IsoDateTimeString;
};
