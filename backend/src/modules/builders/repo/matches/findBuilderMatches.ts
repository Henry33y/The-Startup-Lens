import type pg from "pg";
import { mapBuilderRow, type BuilderRow } from "../../mappers/mapBuilderRow.js";
import type { Builder } from "../../model/Builder.js";
import type { LookingForTag } from "../../model/LookingForTag.js";

export type BuilderMatch = {
  builder: Builder;
  sharedTags: LookingForTag[];
};

type MatchRow = BuilderRow & { shared_tags: string[] };

export const findBuilderMatches = async (
  pool: pg.Pool,
  lookingFor: LookingForTag[],
  excludeBuilderId: string,
  limit: number,
): Promise<BuilderMatch[]> => {
  if (lookingFor.length === 0) {
    return [];
  }

  const result = await pool.query<MatchRow>(
    `SELECT b.id, b.user_id, b.username, b.display_name, b.role, b.bio,
            b.country, b.city, b.avatar_url, b.skills, b.looking_for::text[] AS looking_for,
            b.startup_name, b.startup_ids, b.stage, b.featured, b.badges,
            b.created_at, b.updated_at, shared.shared_tags::text[] AS shared_tags
     FROM builders b
     CROSS JOIN LATERAL (
       SELECT ARRAY(SELECT tag FROM unnest(b.looking_for) AS tag
                    WHERE tag = ANY($1::looking_for_tag[])) AS shared_tags
     ) shared
     WHERE b.id <> $2
       AND b.looking_for && $1::looking_for_tag[]
     ORDER BY cardinality(shared.shared_tags) DESC, b.featured DESC, b.created_at DESC
     LIMIT $3`,
    [lookingFor, excludeBuilderId, limit],
  );

  return result.rows.map((row) => ({
    builder: mapBuilderRow(row),
    sharedTags: (row.shared_tags ?? []) as LookingForTag[],
  }));
};
