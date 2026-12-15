import jwt from "jsonwebtoken";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";
import type { AuthTokenPayload } from "./AuthTokenPayload.js";

export const verifyAccessToken = (
  token: string,
  auth: AuthConfig,
): AuthTokenPayload => {
  const payload = jwt.verify(token, auth.jwtSecret);

  if (typeof payload !== "object" || payload === null) {
    throw new Error("Invalid token payload");
  }

  const sub = (payload as { sub?: unknown }).sub;
  const role = (payload as { role?: unknown }).role;

  if (typeof sub !== "string" || (role !== "builder" && role !== "admin")) {
    throw new Error("Invalid token payload");
  }

  return { sub, role };
};
