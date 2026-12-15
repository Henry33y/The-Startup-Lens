import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { readEmail } from "../../../../http/validation/email/readEmail.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { readRequiredString } from "../../../../http/validation/readFields.js";
import { parseEnum } from "../../../shared/validation/parseEnum.js";
import { SUBMISSION_TYPES } from "../../model/Submission.js";
import { createSubmission } from "../../service/write/createSubmission.js";

export const createSubmissionController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const body = parseJsonObject(req.body);
      const type = parseEnum(body.type, SUBMISSION_TYPES, "type");
      if (!type) {
        throw new AppError({
          statusCode: 400,
          code: "VALIDATION_ERROR",
          message: "Validation failed",
          errors: { type: ["This field is required"] },
        });
      }

      const submission = await createSubmission(pool, {
        type,
        title: readRequiredString(body, "title"),
        submitterName: readRequiredString(body, "submitterName"),
        contactEmail: readEmail(body, "contactEmail"),
        category: readRequiredString(body, "category"),
        description: readRequiredString(body, "description"),
      });

      res.status(201).json(
        successEnvelope({
          httpStatus: 201,
          message: "Submission received",
          data: { submission },
          code: "SUBMISSION_CREATED",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
