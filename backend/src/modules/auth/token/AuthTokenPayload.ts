import type { UserRole } from "../../users/model/User.js";
import type { Uuid } from "../../shared/model/Identity.js";

export type AuthTokenPayload = {
  sub: Uuid;
  role: UserRole;
};
