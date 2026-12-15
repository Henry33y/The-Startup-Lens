import type { User } from "../../users/model/User.js";

export type PublicUser = {
  id: string;
  email: string;
  displayName: string;
  provider: User["provider"];
  role: User["role"];
  createdAt: string;
};

export const toPublicUser = (user: User): PublicUser => {
  return {
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    provider: user.provider,
    role: user.role,
    createdAt: user.createdAt,
  };
};
