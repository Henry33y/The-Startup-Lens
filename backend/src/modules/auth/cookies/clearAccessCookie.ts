import type { Response } from "express";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";
import { accessCookieOptions } from "./accessCookieOptions.js";

export const clearAccessCookie = (res: Response, auth: AuthConfig): void => {
  // Clearing uses the same options (path/domain/samesite/secure) so browsers
  // actually remove the cookie instead of ignoring a non-matching cookie.
  const options = accessCookieOptions(auth);
  res.clearCookie(auth.jwtCookieName, {
    httpOnly: options.httpOnly,
    secure: options.secure,
    sameSite: options.sameSite,
    domain: options.domain,
    path: options.path,
  });
};
