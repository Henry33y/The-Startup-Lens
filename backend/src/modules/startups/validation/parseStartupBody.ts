import { AppError } from "../../../http/errors/AppError.js";
import { readSlug } from "../../../http/validation/slug/readSlug.js";
import { readOptionalString, readRequiredString } from "../../../http/validation/readFields.js";
import { parseEnum } from "../../shared/validation/parseEnum.js";
import { parseStringArray } from "../../shared/validation/parseStringArray.js";
import { CATEGORIES } from "../../shared/model/Category.js";
import { STAGES } from "../../shared/model/Stage.js";
import { STARTUP_STATUSES } from "../model/Startup.js";
import type { CreateStartupInput } from "../service/write/createStartup.js";
import { parseMetrics } from "./parseMetrics.js";

export const parseStartupBody = (body: Record<string, unknown>): CreateStartupInput => {
  const category = parseEnum(body.category, CATEGORIES, "category");
  if (!category) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { category: ["This field is required"] },
    });
  }

  const stage = parseEnum(body.stage, STAGES, "stage");
  if (!stage) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { stage: ["This field is required"] },
    });
  }

  return {
    slug: readSlug(body.slug, "slug", false),
    name: readRequiredString(body, "name"),
    tagline: readRequiredString(body, "tagline"),
    description: readRequiredString(body, "description"),
    problem: readRequiredString(body, "problem"),
    solution: readRequiredString(body, "solution"),
    category,
    stage,
    country: readRequiredString(body, "country"),
    city: readOptionalString(body, "city"),
    logoUrl: readOptionalString(body, "logoUrl"),
    coverImageUrl: readOptionalString(body, "coverImageUrl"),
    metrics: parseMetrics(body.metrics),
    needsRightNow: parseStringArray(body.needsRightNow, "needsRightNow") ?? [],
    spotifyEpisodeUrl: readOptionalString(body, "spotifyEpisodeUrl"),
    audioUrl: readOptionalString(body, "audioUrl"),
    status: parseEnum(body.status, STARTUP_STATUSES, "status"),
  };
};
