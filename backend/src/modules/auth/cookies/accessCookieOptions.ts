import type { CookieOptions } from "express";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";

export const accessCookieOptions = (auth: AuthConfig): CookieOptions => {
  return {
    httpOnly: true,
    secure: auth.cookieSecure,
    sameSite: auth.cookieSameSite,
    domain: auth.cookieDomain,
    path: "/",
    // express expects milliseconds; config stays in seconds because env values are easier to reason about.
    maxAge: auth.jwtExpiresInSeconds * 1000,
  };
};
