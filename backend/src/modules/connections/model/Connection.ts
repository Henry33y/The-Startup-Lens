import type { IsoDateTimeString, Uuid } from "../../shared/model/Identity.js";

export const CONNECTION_STATUSES = ["pending", "accepted", "declined"] as const;
export type ConnectionStatus = (typeof CONNECTION_STATUSES)[number];

export type Connection = {
  id: Uuid;
  fromUid: Uuid;
  fromName: string;
  // Stored as username because the public profile route is username-based.
  toUsername: string;
  toName: string;
  message: string;
  status: ConnectionStatus;
  createdAt: IsoDateTimeString;
};
