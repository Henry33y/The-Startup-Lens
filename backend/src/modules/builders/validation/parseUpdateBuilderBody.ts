import { AppError } from "../../../http/errors/AppError.js";
import {
  hasProvidedField,
  readClearableString,
  readRequiredString,
} from "../../../http/validation/readFields.js";
import { parseEnum } from "../../shared/validation/parseEnum.js";
import { parseEnumArray } from "../../shared/validation/parseEnumArray.js";
import { parseStringArray } from "../../shared/validation/parseStringArray.js";
import { STAGES } from "../../shared/model/Stage.js";
import { LOOKING_FOR_TAGS } from "../model/LookingForTag.js";
import type { UpdateBuilderServiceInput } from "../service/write/updateBuilder.js";

// Only fields present in the request are validated and sent forward. The
// dashboard profile form saves a subset of the profile, so treating omissions
// as errors breaks the real client even though the API is a partial update.
export const parseUpdateBuilderBody = (
  body: Record<string, unknown>,
): UpdateBuilderServiceInput => {
  const input: UpdateBuilderServiceInput = {};

  if (hasProvidedField(body, "displayName")) {
    input.displayName = readRequiredString(body, "displayName");
  }

  if (hasProvidedField(body, "role")) {
    input.role = readRequiredString(body, "role");
  }

  if (hasProvidedField(body, "bio")) {
    input.bio = readRequiredString(body, "bio");
  }

  if (hasProvidedField(body, "country")) {
    input.country = readRequiredString(body, "country");
  }

  if (hasProvidedField(body, "avatarUrl")) {
    input.avatarUrl = typeof body.avatarUrl === "string" ? body.avatarUrl.trim() : readRequiredString(body, "avatarUrl");
  }

  if (hasProvidedField(body, "startupName")) {
    input.startupName = readRequiredString(body, "startupName");
  }

  // stage is mandatory on create, but on update an explicit empty value is a
  // validation failure rather than an omitted field.
  if (hasProvidedField(body, "stage")) {
    const stage = parseEnum(body.stage, STAGES, "stage");
    if (!stage) {
      throw new AppError({
        statusCode: 400,
        code: "VALIDATION_ERROR",
        message: "Validation failed",
        errors: { stage: ["This field is required"] },
      });
    }

    input.stage = stage;
  }

  const city = readClearableString(body, "city");
  if (city !== undefined) {
    input.city = city;
  }

  if (hasProvidedField(body, "skills")) {
    input.skills = parseStringArray(body.skills, "skills", true) ?? [];
  }

  if (hasProvidedField(body, "lookingFor")) {
    input.lookingFor =
      parseEnumArray(body.lookingFor, LOOKING_FOR_TAGS, "lookingFor", true) ?? [];
  }

  if (hasProvidedField(body, "badges")) {
    input.badges = parseStringArray(body.badges, "badges") ?? [];
  }

  return input;
};
