import type pg from "pg";
import { mapBuilderRow, type BuilderRow } from "../../mappers/mapBuilderRow.js";
import type { Builder } from "../../model/Builder.js";
import type { LookingForTag } from "../../model/LookingForTag.js";
import type { Stage } from "../../../shared/model/Stage.js";

export type CreateBuilderInput = {
  userId: string;
  username: string;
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

export const createBuilder = async (
  pool: pg.Pool,
  input: CreateBuilderInput,
): Promise<Builder> => {
  const result = await pool.query<BuilderRow>(
    `INSERT INTO builders
       (user_id, username, display_name, role, bio, country, city, avatar_url,
        skills, looking_for, startup_name, stage, badges)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
     RETURNING id, user_id, username, display_name, role, bio, country, city,
               avatar_url, skills, looking_for::text[] AS looking_for, startup_name, startup_ids,
               stage, featured, badges, created_at, updated_at`,
    [
      input.userId,
      input.username,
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
    ],
  );

  const row = result.rows[0];
  if (!row) {
    throw new Error("Builder insert returned no row");
  }

  return mapBuilderRow(row);
};
