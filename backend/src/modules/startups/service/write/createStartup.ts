import type pg from "pg";
import { isUniqueViolation } from "../../../../db/errors/isUniqueViolation.js";
import { AppError } from "../../../../http/errors/AppError.js";
import { slugify } from "../../../shared/validation/slug/slugify.js";
import type { UserRole } from "../../../users/model/User.js";
import { findBuilderByUserId } from "../../../builders/repo/read/findBuilderByUserId.js";
import { createStartup as createStartupRepo, type CreateStartupRowInput } from "../../repo/write/createStartup.js";
import type { Startup } from "../../model/Startup.js";
import type { StartupStatus } from "../../model/Startup.js";

export type CreateStartupInput = Omit<
  CreateStartupRowInput,
  "founderUid" | "builderId" | "founderIds" | "founders" | "slug" | "status"
> & {
  slug?: string;
  status?: StartupStatus;
};

export const createStartup = async (
  pool: pg.Pool,
  userId: string,
  actorRole: UserRole,
  input: CreateStartupInput,
): Promise<Startup> => {
  if (input.status && actorRole !== "admin") {
    throw new AppError({
      statusCode: 403,
      code: "FORBIDDEN",
      message: "Only admins can publish a startup at creation",
    });
  }

  const builder = await findBuilderByUserId(pool, userId);
  if (!builder) {
    throw new AppError({
      statusCode: 404,
      code: "BUILDER_PROFILE_REQUIRED",
      message: "Create a builder profile before adding a startup",
    });
  }

  const slug = input.slug ?? slugify(input.name);
  if (slug.length === 0) {
    throw new AppError({
      statusCode: 400,
      code: "VALIDATION_ERROR",
      message: "Validation failed",
      errors: { slug: ["Provide a slug or a name that can generate one"] },
    });
  }

  try {
    return await createStartupRepo(pool, {
      ...input,
      slug,
      founderUid: userId,
      builderId: builder.id,
      // The builder profile is the seed founder; later co-founders are added by admins.
      founderIds: [builder.id],
      founders: [
        {
          name: builder.displayName,
          role: builder.role,
          avatarUrl: builder.avatarUrl,
        },
      ],
      status: input.status ?? "pending",
    });
  } catch (error) {
    // The pre-flight slug check would need its own query; the unique index already
    // enforces the rule, so translating it here keeps creation atomic.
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
};
