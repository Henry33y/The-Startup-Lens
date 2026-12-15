import type pg from "pg";
import { mapJourneyRow, type JourneyRow } from "../../mappers/mapJourneyRow.js";
import type { JourneyEntry } from "../../model/JourneyEntry.js";
import type { JourneyType } from "../../model/JourneyType.js";

export type CreateJourneyInput = {
  builderId: string;
  startupId?: string;
  title: string;
  description: string;
  type: JourneyType;
  date: string;
  mediaUrl?: string;
};

export const createJourney = async (
  pool: pg.Pool,
  input: CreateJourneyInput,
): Promise<JourneyEntry> => {
  const result = await pool.query<JourneyRow>(
    `INSERT INTO journey_entries
       (builder_id, startup_id, title, description, type, date, media_url)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, builder_id, startup_id, title, description, type, date,
               media_url, created_at`,
    [
      input.builderId,
      input.startupId ?? null,
      input.title,
      input.description,
      input.type,
      input.date,
      input.mediaUrl ?? null,
    ],
  );

  const row = result.rows[0];
  if (!row) {
    throw new Error("Journey insert returned no row");
  }

  return mapJourneyRow(row);
};
