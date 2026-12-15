import type pg from "pg";
import { mapUserRow, type UserRow } from "../../mappers/mapUserRow.js";
import type { AuthProvider, User } from "../../model/User.js";

type UpdateUserAuthInput = {
  id: string;
  displayName: string;
  provider: AuthProvider;
  passwordHash?: string | null;
};

export const updateUserAuth = async (
  pool: pg.Pool,
  input: UpdateUserAuthInput,
): Promise<User | null> => {
  const result = await pool.query<UserRow>(
    `UPDATE users
     SET display_name = $2,
         provider = $3,
         password_hash = COALESCE($4, password_hash)
     WHERE id = $1
     RETURNING id, email, password_hash, display_name, provider, role, created_at`,
    [input.id, input.displayName, input.provider, input.passwordHash ?? null],
  );

  const row = result.rows[0];
  return row ? mapUserRow(row) : null;
};
