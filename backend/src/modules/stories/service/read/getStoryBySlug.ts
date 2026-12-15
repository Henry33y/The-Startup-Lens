import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { findStoryBySlug } from "../../repo/read/findStoryBySlug.js";
import type { Story } from "../../model/Story.js";

export const getStoryBySlug = async (pool: pg.Pool, slug: string): Promise<Story> => {
  const story = await findStoryBySlug(pool, slug);

  if (!story) {
    throw new AppError({
      statusCode: 404,
      code: "STORY_NOT_FOUND",
      message: "Story not found",
    });
  }

  return story;
};
