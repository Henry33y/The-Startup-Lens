import type { Response } from "express";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";
import { accessCookieOptions } from "./accessCookieOptions.js";

export const setAccessCookie = (
  res: Response,
  token: string,
  auth: AuthConfig,
): void => {
  res.cookie(auth.jwtCookieName, token, accessCookieOptions(auth));
};
