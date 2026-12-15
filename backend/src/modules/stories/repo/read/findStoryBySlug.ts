import type pg from "pg";
import { mapStoryRow, type StoryRow } from "../../mappers/mapStoryRow.js";
import type { Story } from "../../model/Story.js";

export const findStoryBySlug = async (
  pool: pg.Pool,
  slug: string,
): Promise<Story | null> => {
  const result = await pool.query<StoryRow>(
    `SELECT id, title, slug, excerpt, content, cover_image_url,
            youtube_video_id, author, category, reading_time, featured,
            published, created_at, updated_at
     FROM stories
     WHERE slug = $1 AND published = true
     LIMIT 1`,
    [slug],
  );

  const row = result.rows[0];
  return row ? mapStoryRow(row) : null;
};
