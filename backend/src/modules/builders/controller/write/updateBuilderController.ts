import type { NextFunction, Request, Response } from "express";
import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { successEnvelope } from "../../../../http/response/envelope.js";
import { parseJsonObject } from "../../../../http/validation/parseJsonBody.js";
import { readOptionalString, readRequiredString } from "../../../../http/validation/readFields.js";
import { parseEnum } from "../../../shared/validation/parseEnum.js";
import { parseEnumArray } from "../../../shared/validation/parseEnumArray.js";
import { parseStringArray } from "../../../shared/validation/parseStringArray.js";
import { STAGES } from "../../../shared/model/Stage.js";
import { LOOKING_FOR_TAGS } from "../../model/LookingForTag.js";
import { updateBuilder, type UpdateBuilderServiceInput } from "../../service/write/updateBuilder.js";

export const updateBuilderController = (pool: pg.Pool) => {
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
      const stage = parseEnum(body.stage, STAGES, "stage");
      if (!stage) {
        throw new AppError({
          statusCode: 400,
          code: "VALIDATION_ERROR",
          message: "Validation failed",
          errors: { stage: ["This field is required"] },
        });
      }

      const input: UpdateBuilderServiceInput = {
        displayName: readRequiredString(body, "displayName"),
        role: readRequiredString(body, "role"),
        bio: readRequiredString(body, "bio"),
        country: readRequiredString(body, "country"),
        city: readOptionalString(body, "city"),
        avatarUrl: readRequiredString(body, "avatarUrl"),
        skills: parseStringArray(body.skills, "skills", true) ?? [],
        lookingFor: parseEnumArray(body.lookingFor, LOOKING_FOR_TAGS, "lookingFor", true) ?? [],
        startupName: readRequiredString(body, "startupName"),
        stage,
        badges: parseStringArray(body.badges, "badges") ?? [],
      };

      const builder = await updateBuilder(pool, req.auth.id, input);

      res.status(200).json(
        successEnvelope({
          httpStatus: 200,
          message: "Builder profile updated",
          data: { builder },
          code: "BUILDER_UPDATED",
          requestId: req.requestId,
        }),
      );
    } catch (error) {
      next(error);
    }
  };
};
