import jwt from "jsonwebtoken";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";
import type { AuthTokenPayload } from "./AuthTokenPayload.js";

export const signAccessToken = (
  payload: AuthTokenPayload,
  auth: AuthConfig,
): string => {
  // JWT stays small (id + role). Profile data is loaded from the DB when needed
  // so role/name changes take effect without waiting for token expiry.
  return jwt.sign(payload, auth.jwtSecret, {
    expiresIn: auth.jwtExpiresInSeconds,
  });
};
