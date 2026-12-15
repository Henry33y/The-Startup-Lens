import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { findBuilderByUserId } from "../../repo/read/findBuilderByUserId.js";
import { updateBuilder as updateBuilderRepo, type UpdateBuilderInput } from "../../repo/write/updateBuilder.js";
import type { Builder } from "../../model/Builder.js";

export type UpdateBuilderServiceInput = Omit<UpdateBuilderInput, "id" | "userId">;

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
    ...input,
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
