import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { findBuilderByUserId } from "../../repo/read/findBuilderByUserId.js";
import { updateBuilder as updateBuilderRepo, type UpdateBuilderInput } from "../../repo/write/updateBuilder.js";
import type { Builder } from "../../model/Builder.js";

// city uses null as an explicit clear signal because undefined means the
// field was omitted from the partial update. Everything else is optional too,
// and the stored profile fills in anything the client leaves out.
export type UpdateBuilderServiceInput = Partial<
  Omit<UpdateBuilderInput, "id" | "userId" | "city">
> & {
  city?: string | null;
};

export const updateBuilder = async (
  pool: pg.Pool,
  userId: string,
  input: UpdateBuilderServiceInput,
): Promise<Builder> => {
  const builder = await findBuilderByUserId(pool, userId);

  if (!builder) {
    throw new AppError({
      statusCode: 404,
      code: "BUILDER_NOT_FOUND",
      message: "Builder profile not found",
    });
  }

  const updated = await updateBuilderRepo(pool, {
    displayName: input.displayName ?? builder.displayName,
    role: input.role ?? builder.role,
    bio: input.bio ?? builder.bio,
    country: input.country ?? builder.country,
    city: input.city === null ? undefined : input.city ?? builder.city,
    avatarUrl: input.avatarUrl ?? builder.avatarUrl,
    skills: input.skills ?? builder.skills,
    lookingFor: input.lookingFor ?? builder.lookingFor,
    startupName: input.startupName ?? builder.startupName,
    stage: input.stage ?? builder.stage,
    badges: input.badges ?? builder.badges ?? [],
    id: builder.id,
    userId,
  });

  if (!updated) {
    throw new AppError({
      statusCode: 404,
      code: "BUILDER_NOT_FOUND",
      message: "Builder profile not found",
    });
  }

  return updated;
};
