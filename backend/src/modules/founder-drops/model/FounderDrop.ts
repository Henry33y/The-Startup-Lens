import type { IsoDateTimeString, Uuid } from "../../shared/model/Identity.js";

export type FounderDrop = {
  id: Uuid;
  title: string;
  // URL-safe slug used by /founder-drops/[slug].
  slug: string;
  quote: string;
  founderName: string;
  founderRole: string;
  startupName: string;
  avatarUrl: string;
  videoThumbnailUrl: string;
  videoUrl?: string;
  duration: string;
  createdAt: IsoDateTimeString;
};
