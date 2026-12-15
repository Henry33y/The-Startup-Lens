import type { IsoDateTimeString, Uuid } from "../../shared/model/Identity.js";

export type NewsletterSubscriber = {
  id: Uuid;
  // Unique + lowercase at the API/DB layer so the same inbox can't subscribe twice.
  email: string;
  // Source tells us where the signup came from (footer, landing, etc.).
  source: string;
  createdAt: IsoDateTimeString;
};
