import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { findNewsletterSubscriberByEmail } from "../../repo/read/findNewsletterSubscriberByEmail.js";
import { subscribeNewsletter as subscribeRepo } from "../../repo/write/subscribeNewsletter.js";
import type { NewsletterSubscriber } from "../../model/NewsletterSubscriber.js";

const DEFAULT_SOURCE = "footer";

export const subscribeNewsletter = async (
  pool: pg.Pool,
  email: string,
  source?: string,
): Promise<NewsletterSubscriber> => {
  const subscriber = await subscribeRepo(pool, email, source ?? DEFAULT_SOURCE);
  if (subscriber) {
    return subscriber;
  }

  const existing = await findNewsletterSubscriberByEmail(pool, email);
  if (existing) {
    return existing;
  }

  throw new AppError({
    statusCode: 500,
    code: "NEWSLETTER_SUBSCRIBE_FAILED",
    message: "Could not complete newsletter subscription",
  });
};
