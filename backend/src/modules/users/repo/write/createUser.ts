import type pg from "pg";
import { mapUserRow, type UserRow } from "../../mappers/mapUserRow.js";
import type { AuthProvider, User, UserRole } from "../../model/User.js";

type CreateUserInput = {
  email: string;
  passwordHash: string | null;
  displayName: string;
  provider: AuthProvider;
  role: UserRole;
};

export const createUser = async (
  pool: pg.Pool,
  input: CreateUserInput,
): Promise<User> => {
  const result = await pool.query<UserRow>(
    `INSERT INTO users (email, password_hash, display_name, provider, role)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, email, password_hash, display_name, provider, role, created_at`,
    [input.email, input.passwordHash, input.displayName, input.provider, input.role],
  );

  // INSERT ... RETURNING always yields the created row on success; if it doesn't,
  // failing loudly is safer than returning a partial/undefined user.
  const row = result.rows[0];
  if (!row) {
    throw new Error("User insert returned no row");
  }

  return mapUserRow(row);
};
