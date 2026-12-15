import type pg from "pg";
import type { ContactMessage } from "../../model/ContactMessage.js";

type ContactMessageRow = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: Date;
};

export type CreateContactMessageRowInput = {
  name: string;
  email: string;
  message: string;
};

const mapContactMessageRow = (row: ContactMessageRow): ContactMessage => ({
  id: row.id,
  name: row.name,
  email: row.email,
  message: row.message,
  createdAt: row.created_at.toISOString(),
});

export const createContactMessage = async (
  pool: pg.Pool,
  input: CreateContactMessageRowInput,
): Promise<ContactMessage> => {
  const result = await pool.query<ContactMessageRow>(
    `INSERT INTO contact_messages (name, email, message)
     VALUES ($1, $2, $3)
     RETURNING id, name, email, message, created_at`,
    [input.name, input.email, input.message],
  );

  const row = result.rows[0];
  if (!row) {
    throw new Error("Contact message insert returned no row");
  }

  return mapContactMessageRow(row);
};
