import type { LookingForTag } from "../model/LookingForTag.js";
import type { Builder } from "../model/Builder.js";
import type { Stage } from "../../shared/model/Stage.js";

export type BuilderRow = {
  id: string;
  user_id: string;
  username: string;
  display_name: string;
  role: string;
  bio: string;
  country: string;
  city: string | null;
  avatar_url: string;
  skills: string[];
  looking_for: string[];
  startup_name: string;
  startup_ids: string[];
  stage: Stage;
  featured: boolean;
  badges: string[] | null;
  created_at: Date;
  updated_at: Date;
};

export const mapBuilderRow = (row: BuilderRow): Builder => {
  return {
    id: row.id,
    userId: row.user_id,
    username: row.username,
    displayName: row.display_name,
    role: row.role,
    bio: row.bio,
    country: row.country,
    ...(row.city ? { city: row.city } : {}),
    avatarUrl: row.avatar_url,
    skills: row.skills ?? [],
    lookingFor: (row.looking_for ?? []) as LookingForTag[],
    startupName: row.startup_name,
    startupIds: row.startup_ids ?? [],
    stage: row.stage,
    featured: row.featured,
    ...(row.badges ? { badges: row.badges } : {}),
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
  };
};
