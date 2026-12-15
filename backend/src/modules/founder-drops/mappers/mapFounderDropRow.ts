import type { FounderDrop } from "../model/FounderDrop.js";

export type FounderDropRow = {
  id: string;
  title: string;
  slug: string;
  quote: string;
  founder_name: string;
  founder_role: string;
  startup_name: string;
  avatar_url: string;
  video_thumbnail_url: string;
  video_url: string | null;
  duration: string;
  created_at: Date;
};

export const mapFounderDropRow = (row: FounderDropRow): FounderDrop => {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    quote: row.quote,
    founderName: row.founder_name,
    founderRole: row.founder_role,
    startupName: row.startup_name,
    avatarUrl: row.avatar_url,
    videoThumbnailUrl: row.video_thumbnail_url,
    ...(row.video_url ? { videoUrl: row.video_url } : {}),
    duration: row.duration,
    createdAt: row.created_at.toISOString(),
  };
};
