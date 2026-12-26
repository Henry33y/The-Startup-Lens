import type pg from "pg";
import type { User } from "../../../users/model/User.js";
import { mapUserRow, type UserRow } from "../../../users/mappers/mapUserRow.js";

export const isAdminEmail = (email: string, adminEmails: string[] = []): boolean =>
  adminEmails.includes(email.trim().toLowerCase());

export const promoteAdminIfListed = async (
  pool: pg.Pool,
  user: User,
  adminEmails: string[] = [],
): Promise<User> => {
  if (user.role === "admin" || !isAdminEmail(user.email, adminEmails)) return user;
  const result = await pool.query<UserRow>(
    `UPDATE users SET role = 'admin' WHERE id = $1
     RETURNING id, email, password_hash, display_name, provider, role, created_at`,
    [user.id],
  );
  const row = result.rows[0];
  return row ? mapUserRow(row) : { ...user, role: "admin" };
};
