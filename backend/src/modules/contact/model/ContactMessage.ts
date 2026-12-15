import type { IsoDateTimeString, Uuid } from "../../shared/model/Identity.js";

export type ContactMessage = {
  id: Uuid;
  name: string;
  email: string;
  message: string;
  createdAt: IsoDateTimeString;
};
