import type pg from "pg";
import type { ContactMessage } from "../../model/ContactMessage.js";
import { createContactMessage as createContactMessageRepo, type CreateContactMessageRowInput } from "../../repo/write/createContactMessage.js";

export const createContactMessage = async (
  pool: pg.Pool,
  input: CreateContactMessageRowInput,
): Promise<ContactMessage> => {
  return createContactMessageRepo(pool, input);
};
