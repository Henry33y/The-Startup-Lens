import type { NewsletterSubscriber } from "../model/NewsletterSubscriber.js";

export type NewsletterSubscriberRow = {
  id: string;
  email: string;
  source: string;
  created_at: Date;
};

export const mapNewsletterSubscriberRow = (
  row: NewsletterSubscriberRow,
): NewsletterSubscriber => ({
  id: row.id,
  email: row.email,
  source: row.source,
  createdAt: row.created_at.toISOString(),
});
