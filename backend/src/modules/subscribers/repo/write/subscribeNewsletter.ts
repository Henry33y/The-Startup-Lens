import type pg from "pg";
import { mapNewsletterSubscriberRow, type NewsletterSubscriberRow } from "../../mappers/mapNewsletterSubscriberRow.js";
import type { NewsletterSubscriber } from "../../model/NewsletterSubscriber.js";

export const subscribeNewsletter = async (
  pool: pg.Pool,
  email: string,
  source: string,
): Promise<NewsletterSubscriber | null> => {
  // DO NOTHING makes repeat submissions idempotent. The caller can return the
  // existing subscriber instead of exposing a duplicate-email conflict.
  const result = await pool.query<NewsletterSubscriberRow>(
    `INSERT INTO newsletter_subscribers (email, source)
     VALUES ($1, $2)
     ON CONFLICT (email) DO NOTHING
     RETURNING id, email, source, created_at`,
    [email, source],
  );

  const row = result.rows[0];
  return row ? mapNewsletterSubscriberRow(row) : null;
};
