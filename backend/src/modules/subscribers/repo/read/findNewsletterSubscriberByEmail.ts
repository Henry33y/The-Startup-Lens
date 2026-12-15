import type pg from "pg";
import { mapNewsletterSubscriberRow, type NewsletterSubscriberRow } from "../../mappers/mapNewsletterSubscriberRow.js";
import type { NewsletterSubscriber } from "../../model/NewsletterSubscriber.js";

export const findNewsletterSubscriberByEmail = async (
  pool: pg.Pool,
  email: string,
): Promise<NewsletterSubscriber | null> => {
  const result = await pool.query<NewsletterSubscriberRow>(
    `SELECT id, email, source, created_at
     FROM newsletter_subscribers
     WHERE email = $1
     LIMIT 1`,
    [email],
  );

  const row = result.rows[0];
  return row ? mapNewsletterSubscriberRow(row) : null;
};
