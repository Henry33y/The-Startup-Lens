import type { JourneyEntry } from "../model/JourneyEntry.js";
import type { JourneyType } from "../model/JourneyType.js";

export type JourneyRow = {
  id: string;
  builder_id: string;
  startup_id: string | null;
  title: string;
  description: string;
  type: JourneyType;
  date: string;
  media_url: string | null;
  created_at: Date;
};

export const mapJourneyRow = (row: JourneyRow): JourneyEntry => {
  return {
    id: row.id,
    builderId: row.builder_id,
    ...(row.startup_id ? { startupId: row.startup_id } : {}),
    title: row.title,
    description: row.description,
    type: row.type,
    date: row.date,
    ...(row.media_url ? { mediaUrl: row.media_url } : {}),
    createdAt: row.created_at.toISOString(),
  };
};
