import type pg from "pg";
import { mapBuilderRow, type BuilderRow } from "../../mappers/mapBuilderRow.js";
import type { Builder } from "../../model/Builder.js";

export const findBuilderByUsername = async (
  pool: pg.Pool,
  username: string,
): Promise<Builder | null> => {
  const result = await pool.query<BuilderRow>(
    `SELECT id, user_id, username, display_name, role, bio, country, city,
            avatar_url, skills, looking_for::text[] AS looking_for, startup_name, startup_ids,
            stage, featured, badges, created_at, updated_at
     FROM builders
     WHERE username = $1
     LIMIT 1`,
    [username],
  );

  const row = result.rows[0];
  return row ? mapBuilderRow(row) : null;
};
