import type { IsoDateTimeString, Uuid } from "../../shared/model/Identity.js";
import type { JourneyType } from "./JourneyType.js";

export type JourneyEntry = {
  id: Uuid;
  builderId: Uuid;
  // Optional because a log can belong to the builder before a startup record exists.
  startupId?: Uuid;
  title: string;
  description: string;
  type: JourneyType;
  // Display/ISO date string; kept as string to match the frontend contract.
  date: string;
  mediaUrl?: string;
  createdAt: IsoDateTimeString;
};
