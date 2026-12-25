import type pg from "pg";
import { isUniqueViolation } from "../../../../db/errors/isUniqueViolation.js";
import { AppError } from "../../../../http/errors/AppError.js";
import type { UserRole } from "../../../users/model/User.js";
import { findStartupById } from "../../repo/read/findStartupById.js";
import { updateStartup as updateStartupRepo } from "../../repo/write/updateStartup.js";
import type { Startup, StartupStatus } from "../../model/Startup.js";
import type { StartupMetrics } from "../../model/StartupMetrics.js";
import type { Category } from "../../../shared/model/Category.js";
import type { Stage } from "../../../shared/model/Stage.js";

// Nullable optional fields use null as an explicit clear signal so undefined
// can keep meaning "omitted, keep the stored value" during partial updates.
export type UpdateStartupServiceInput = {
  name?: string;
  slug?: string;
  tagline?: string;
  description?: string;
  problem?: string;
  solution?: string;
  category?: Category;
  stage?: Stage;
  country?: string;
  city?: string | null;
  logoUrl?: string | null;
  coverImageUrl?: string | null;
  metrics?: StartupMetrics | null;
  needsRightNow?: string[];
  spotifyEpisodeUrl?: string | null;
  audioUrl?: string | null;
  status?: StartupStatus;
};

export const updateStartup = async (
  pool: pg.Pool,
  id: string,
  userId: string,
  actorRole: UserRole,
  input: UpdateStartupServiceInput,
): Promise<Startup> => {
  const existing = await findStartupById(pool, id);
  if (!existing) {
    throw new AppError({
      statusCode: 404,
      code: "STARTUP_NOT_FOUND",
      message: "Startup not found",
    });
  }

  if (existing.founderUid !== userId && actorRole !== "admin") {
    throw new AppError({
      statusCode: 403,
      code: "FORBIDDEN",
      message: "Only the founder or an admin can edit this startup",
    });
  }

  if (input.status !== undefined && actorRole !== "admin") {
    throw new AppError({
      statusCode: 403,
      code: "FORBIDDEN",
      message: "Only admins can change startup status",
    });
  }

  let updated: Startup | null;
  try {
    updated = await updateStartupRepo(pool, {
      id,
      name: input.name ?? existing.name,
      slug: input.slug ?? existing.slug,
      tagline: input.tagline ?? existing.tagline,
      description: input.description ?? existing.description,
      problem: input.problem ?? existing.problem,
      solution: input.solution ?? existing.solution,
      category: input.category ?? existing.category,
      stage: input.stage ?? existing.stage,
      country: input.country ?? existing.country,
      city: input.city === null ? undefined : input.city ?? existing.city,
      logoUrl: input.logoUrl === null ? undefined : input.logoUrl ?? existing.logoUrl,
      coverImageUrl:
        input.coverImageUrl === null ? undefined : input.coverImageUrl ?? existing.coverImageUrl,
      metrics: input.metrics === null ? undefined : input.metrics ?? existing.metrics,
      needsRightNow: input.needsRightNow ?? existing.needsRightNow ?? [],
      spotifyEpisodeUrl:
        input.spotifyEpisodeUrl === null
          ? undefined
          : input.spotifyEpisodeUrl ?? existing.spotifyEpisodeUrl,
      audioUrl: input.audioUrl === null ? undefined : input.audioUrl ?? existing.audioUrl,
      status: input.status,
    });
  } catch (error) {
    // PUT includes the slug when a rename happens, so it can collide with
    // another startup's unique index. Translate the DB guard to a 409.
    if (isUniqueViolation(error)) {
      throw new AppError({
        statusCode: 409,
        code: "SLUG_ALREADY_IN_USE",
        message: "This startup slug is already in use",
        errors: { slug: ["Slug is already in use"] },
      });
    }

    throw error;
  }

  if (!updated) {
    throw new AppError({
      statusCode: 404,
      code: "STARTUP_NOT_FOUND",
      message: "Startup not found",
    });
  }

  return updated;
};
