import type pg from "pg";
import { AppError } from "../../../../http/errors/AppError.js";
import { verifyGoogleIdToken } from "../../google/verifyGoogleIdToken.js";
import { createUser } from "../../../users/repo/write/createUser.js";
import { findUserByEmail } from "../../../users/repo/read/findUserByEmail.js";
import { updateUserAuth } from "../../../users/repo/write/updateUserAuth.js";
import type { User } from "../../../users/model/User.js";
import { isAdminEmail, promoteAdminIfListed } from "../admin/promoteAdmin.js";

export type GoogleAuthInput = {
  idToken: string;
  googleClientId?: string;
  adminEmails?: string[];
};

export const googleAuth = async (pool: pg.Pool, input: GoogleAuthInput): Promise<User> => {
  const identity = await verifyGoogleIdToken(input.idToken, input.googleClientId);

  if (!identity.emailVerified) {
    throw new AppError({
      statusCode: 401,
      code: "GOOGLE_EMAIL_NOT_VERIFIED",
      message: "Google account email is not verified",
    });
  }

  const existing = await findUserByEmail(pool, identity.email);
  if (existing) {
    // Linking the Google provider on an existing email-based account lets the same
    // person sign in both ways without creating a duplicate user row.
    const updated = await updateUserAuth(pool, {
      id: existing.id,
      displayName: existing.displayName || identity.displayName,
      provider: "google",
      passwordHash: null,
    });

    return promoteAdminIfListed(pool, updated ?? existing, input.adminEmails);
  }

  return createUser(pool, {
    email: identity.email,
    passwordHash: null,
    displayName: identity.displayName,
    provider: "google",
    role: isAdminEmail(identity.email, input.adminEmails) ? "admin" : "builder",
  });
};
