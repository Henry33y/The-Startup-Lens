import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import type { AuthConfig } from "../../../../config/auth/loadAuthConfig.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { setAccessCookie } from "../../cookies/setAccessCookie.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { readRequiredString } from "../../../../http/validation/readFields.js";
import { toPublicUser } from "../../http/publicUser.js";
import { loginWithEmail } from "../../service/login/loginWithEmail.js";
import { signAccessToken } from "../../token/signAccessToken.js";

export const loginController = (pool: pg.Pool, auth: AuthConfig) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const body = parseJsonObject(req.body);
      const user = await loginWithEmail(pool, {
        adminEmails: auth.adminEmails,
        email: readRequiredString(body, "email"),
        password: readRequiredString(body, "password"),
      });

      const token = signAccessToken({ sub: user.id, role: user.role }, auth);
      setAccessCookie(res, token, auth);

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Signed in",
          data: { user: toPublicUser(user) },
          code: "AUTH_LOGGED_IN",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
