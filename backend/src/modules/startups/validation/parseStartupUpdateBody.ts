import { AppError } from "../../../http/errors/AppError.js";
import { readSlug } from "../../../http/validation/slug/readSlug.js";
import {
  hasProvidedField,
  readClearableString,
  readRequiredString,
} from "../../../http/validation/readFields.js";
import { parseEnum } from "../../shared/validation/parseEnum.js";
import { parseStringArray } from "../../shared/validation/parseStringArray.js";
import { CATEGORIES } from "../../shared/model/Category.js";
import { STAGES } from "../../shared/model/Stage.js";
import { STARTUP_STATUSES } from "../model/Startup.js";
import type { UpdateStartupServiceInput } from "../service/write/updateStartup.js";
import { parseMetrics } from "./parseMetrics.js";

const readUpdateEnum = <T extends string>(
  body: Record<string, unknown>,
  field: string,
  values: readonly T[],
): T | undefined => {
  if (!hasProvidedField(body, field)) {
    return undefined;
  }

  const value = parseEnum(body[field], values, field);
  if (!value) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { [field]: ["This field is required"] },
    });
  }

  return value;
};

// Partial startup updates validate only the keys the client sent. Omitted keys
// are filled from the stored startup in the service so the frontend helper can
// patch a single field without resending the whole startup.
export const parseStartupUpdateBody = (
  body: Record<string, unknown>,
): UpdateStartupServiceInput => {
  const input: UpdateStartupServiceInput = {};

  if (hasProvidedField(body, "slug")) {
    input.slug = readSlug(body.slug, "slug", true);
  }

  if (hasProvidedField(body, "name")) {
    input.name = readRequiredString(body, "name");
  }

  if (hasProvidedField(body, "tagline")) {
    input.tagline = readRequiredString(body, "tagline");
  }

  if (hasProvidedField(body, "description")) {
    input.description = readRequiredString(body, "description");
  }

  if (hasProvidedField(body, "problem")) {
    input.problem = readRequiredString(body, "problem");
  }

  if (hasProvidedField(body, "solution")) {
    input.solution = readRequiredString(body, "solution");
  }

  if (hasProvidedField(body, "country")) {
    input.country = readRequiredString(body, "country");
  }

  const category = readUpdateEnum(body, "category", CATEGORIES);
  if (category) {
    input.category = category;
  }

  const stage = readUpdateEnum(body, "stage", STAGES);
  if (stage) {
    input.stage = stage;
  }

  const status = readUpdateEnum(body, "status", STARTUP_STATUSES);
  if (status) {
    input.status = status;
  }

  const city = readClearableString(body, "city");
  if (city !== undefined) {
    input.city = city;
  }

  const logoUrl = readClearableString(body, "logoUrl");
  if (logoUrl !== undefined) {
    input.logoUrl = logoUrl;
  }

  const coverImageUrl = readClearableString(body, "coverImageUrl");
  if (coverImageUrl !== undefined) {
    input.coverImageUrl = coverImageUrl;
  }

  const spotifyEpisodeUrl = readClearableString(body, "spotifyEpisodeUrl");
  if (spotifyEpisodeUrl !== undefined) {
    input.spotifyEpisodeUrl = spotifyEpisodeUrl;
  }

  const audioUrl = readClearableString(body, "audioUrl");
  if (audioUrl !== undefined) {
    input.audioUrl = audioUrl;
  }

  if (hasProvidedField(body, "metrics")) {
    input.metrics = body.metrics === null ? null : parseMetrics(body.metrics);
  }

  if (hasProvidedField(body, "needsRightNow")) {
    input.needsRightNow = parseStringArray(body.needsRightNow, "needsRightNow") ?? [];
  }

  return input;
};
