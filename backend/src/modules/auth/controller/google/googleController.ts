import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import type { AuthConfig } from "../../../../config/auth/loadAuthConfig.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { setAccessCookie } from "../../cookies/setAccessCookie.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { readRequiredString } from "../../../../http/validation/readFields.js";
import { toPublicUser } from "../../http/publicUser.js";
import { googleAuth } from "../../service/google/googleAuth.js";
import { signAccessToken } from "../../token/signAccessToken.js";

export const googleController = (pool: pg.Pool, auth: AuthConfig) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const body = parseJsonObject(req.body);
      const user = await googleAuth(pool, {
        idToken: readRequiredString(body, "idToken"),
        googleClientId: auth.googleClientId,
        adminEmails: auth.adminEmails,
      });

      const token = signAccessToken({ sub: user.id, role: user.role }, auth);
      setAccessCookie(res, token, auth);

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Signed in with Google",
          data: { user: toPublicUser(user) },
          code: "AUTH_GOOGLE_OK",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
