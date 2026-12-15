import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readEmail } from "../../../../http/validation/email/readEmail.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { readOptionalString } from "../../../../http/validation/readFields.js";
import { subscribeNewsletter } from "../../service/write/subscribeNewsletter.js";

export const subscribeNewsletterController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const body = parseJsonObject(req.body);
      const subscriber = await subscribeNewsletter(
        pool,
        readEmail(body),
        readOptionalString(body, "source"),
      );

      res.status(201).json(
        successEnvelope({
          httpStatus: 201,
          message: "Subscribed to the newsletter",
          data: { subscriber },
          code: "NEWSLETTER_SUBSCRIBED",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
