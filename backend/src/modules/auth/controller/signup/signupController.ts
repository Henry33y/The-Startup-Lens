import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import type { AuthConfig } from "../../../../config/auth/loadAuthConfig.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { setAccessCookie } from "../../cookies/setAccessCookie.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { readRequiredString } from "../../../../http/validation/readFields.js";
import { toPublicUser } from "../../http/publicUser.js";
import { signupWithEmail } from "../../service/signup/signupWithEmail.js";
import { signAccessToken } from "../../token/signAccessToken.js";

export const signupController = (pool: pg.Pool, auth: AuthConfig) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const body = parseJsonObject(req.body);
      const user = await signupWithEmail(pool, {
        adminEmails: auth.adminEmails,
        email: readRequiredString(body, "email"),
        password: readRequiredString(body, "password"),
        displayName: readRequiredString(body, "displayName"),
      });

      const token = signAccessToken({ sub: user.id, role: user.role }, auth);
      setAccessCookie(res, token, auth);

      res.status(201).json(
        successEnvelope({
          httpStatus: 201,
          message: "Account created",
          data: { user: toPublicUser(user) },
          code: "AUTH_SIGNED_UP",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
