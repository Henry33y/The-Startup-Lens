import type { Request, Response } from "express";
import type { AuthConfig } from "../../../../config/auth/loadAuthConfig.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { clearAccessCookie } from "../../cookies/clearAccessCookie.js";

export const logoutController = (auth: AuthConfig) => {
  return (req: Request, res: Response): void => {
    clearAccessCookie(res, auth);

    res.status(200).json(
      successEnvelope({
        httpStatus: 200,
        message: "Signed out",
        data: { signedOut: true },
        code: "AUTH_LOGGED_OUT",
        requestId: req.requestId,
      }),
    );
  };
};
