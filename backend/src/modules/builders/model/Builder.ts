import type { IsoDateTimeString, Uuid } from "../../shared/model/Identity.js";
import type { Stage } from "../../shared/model/Stage.js";
import type { LookingForTag } from "./LookingForTag.js";

export type Builder = {
  id: Uuid;
  userId: Uuid;
  // URL-safe handle used by /builders/[username].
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
  startupIds: Uuid[];
  stage: Stage;
  featured: boolean;
  badges?: string[];
  createdAt: IsoDateTimeString;
  updatedAt: IsoDateTimeString;
};
