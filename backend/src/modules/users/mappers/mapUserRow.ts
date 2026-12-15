import type { User } from "../model/User.js";

export type UserRow = {
  id: string;
  email: string;
  password_hash: string | null;
  display_name: string;
  provider: User["provider"];
  role: User["role"];
  created_at: Date;
};

export const mapUserRow = (row: UserRow): User => {
  return {
    id: row.id,
    email: row.email,
    passwordHash: row.password_hash,
    displayName: row.display_name,
    provider: row.provider,
    role: row.role,
    createdAt: row.created_at.toISOString(),
  };
};
