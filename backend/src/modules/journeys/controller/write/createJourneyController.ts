import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { readOptionalString, readRequiredString } from "../../../../http/validation/readFields.js";
import { readOptionalUuid } from "../../../../http/validation/uuid/readUuid.js";
import { parseEnum } from "../../../shared/validation/parseEnum.js";
import { JOURNEY_TYPES } from "../../model/JourneyType.js";
import { createJourney, type CreateJourneyServiceInput } from "../../service/write/createJourney.js";

export const createJourneyController = (pool: pg.Pool) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.auth) {
        throw new AppError({
          statusCode: 401,
          code: "AUTH_REQUIRED",
          message: "Authentication required",
        });
      }

      const body = parseJsonObject(req.body);
      const type = parseEnum(body.type, JOURNEY_TYPES, "type");
      if (!type) {
        throw new AppError({
          statusCode: 400,
          code: "VALIDATION_ERROR",
          message: "Validation failed",
          errors: { type: ["This field is required"] },
        });
      }

      const input: CreateJourneyServiceInput = {
        builderId: readOptionalUuid(body.builderId, "builderId"),
        startupId: readOptionalUuid(body.startupId, "startupId"),
        title: readRequiredString(body, "title"),
        description: readRequiredString(body, "description"),
        type,
        date: readRequiredString(body, "date"),
        mediaUrl: readOptionalString(body, "mediaUrl"),
      };

      const journey = await createJourney(pool, req.auth.id, req.auth.role, input);

      res.status(201).json(
        successEnvelope({
          httpStatus: 201,
          message: "Build log created",
          data: { journey },
          code: "JOURNEY_CREATED",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
