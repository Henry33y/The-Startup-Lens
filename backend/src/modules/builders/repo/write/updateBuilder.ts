import type pg from "pg";
import { mapBuilderRow, type BuilderRow } from "../../mappers/mapBuilderRow.js";
import type { Builder } from "../../model/Builder.js";
import type { LookingForTag } from "../../model/LookingForTag.js";
import type { Stage } from "../../../shared/model/Stage.js";

export type UpdateBuilderInput = {
  id: string;
  userId: string;
  displayName: string;
  role: string;
  bio: string;
  country: string;
  city?: string;
  avatarUrl: string;
  skills: string[];
  lookingFor: LookingForTag[];
  startupName: string;
  stage: Stage;
  badges?: string[];
};

export const updateBuilder = async (
  pool: pg.Pool,
  input: UpdateBuilderInput,
): Promise<Builder | null> => {
  const result = await pool.query<BuilderRow>(
    `UPDATE builders
     SET display_name = $2,
         role = $3,
         bio = $4,
         country = $5,
         city = $6,
         avatar_url = $7,
         skills = $8,
         looking_for = $9,
         startup_name = $10,
         stage = $11,
         badges = $12,
         updated_at = now()
     WHERE id = $1 AND user_id = $13
     RETURNING id, user_id, username, display_name, role, bio, country, city,
               avatar_url, skills, looking_for::text[] AS looking_for, startup_name, startup_ids,
               stage, featured, badges, created_at, updated_at`,
    [
      input.id,
      input.displayName,
      input.role,
      input.bio,
      input.country,
      input.city ?? null,
      input.avatarUrl,
      input.skills,
      input.lookingFor,
      input.startupName,
      input.stage,
      input.badges ?? [],
      input.userId,
    ],
  );

  const row = result.rows[0];
  return row ? mapBuilderRow(row) : null;
};
