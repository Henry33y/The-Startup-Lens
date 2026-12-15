import type pg from "pg";
import { mapUserRow, type UserRow } from "../../mappers/mapUserRow.js";
import type { User } from "../../model/User.js";

export const findUserByEmail = async (
  pool: pg.Pool,
  email: string,
): Promise<User | null> => {
  const result = await pool.query<UserRow>(
    `SELECT id, email, password_hash, display_name, provider, role, created_at
     FROM users
     WHERE email = $1
     LIMIT 1`,
    [email],
  );

  const row = result.rows[0];
  return row ? mapUserRow(row) : null;
};
