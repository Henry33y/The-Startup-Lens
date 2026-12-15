import { AppError } from "../../../http/errors/AppError.js";
import type { GoogleIdentity } from "./GoogleIdentity.js";

type GoogleTokenInfo = {
  aud?: string;
  email?: string;
  email_verified?: string;
  name?: string;
  given_name?: string;
  family_name?: string;
};

const TOKENINFO_URL = "https://oauth2.googleapis.com/tokeninfo";

// We verify Google ID tokens by calling Google's tokeninfo endpoint. This avoids
// adding a Google SDK while still letting Google validate signature/expiry/audience.
export const verifyGoogleIdToken = async (
  idToken: string,
  clientId: string | undefined,
): Promise<GoogleIdentity> => {
  if (!clientId) {
    throw new AppError({
      statusCode: 500,
      code: "GOOGLE_AUTH_NOT_CONFIGURED",
      message: "Google authentication is not configured",
    });
  }

  const response = await fetch(`${TOKENINFO_URL}?id_token=${encodeURIComponent(idToken)}`);
  if (!response.ok) {
    throw new AppError({
      statusCode: 401,
      code: "INVALID_GOOGLE_TOKEN",
      message: "Google sign-in token is invalid",
    });
  }

  const payload = (await response.json()) as GoogleTokenInfo;
  if (payload.aud !== clientId) {
    throw new AppError({
      statusCode: 401,
      code: "INVALID_GOOGLE_TOKEN",
      message: "Google sign-in token is invalid",
    });
  }

  const email = payload.email?.trim().toLowerCase();
  if (!email) {
    throw new AppError({
      statusCode: 401,
      code: "INVALID_GOOGLE_TOKEN",
      message: "Google account email is missing",
    });
  }

  const displayName =
    payload.name?.trim() ||
    [payload.given_name, payload.family_name].filter(Boolean).join(" ").trim() ||
    email.split("@")[0];

  return {
    email,
    displayName,
    emailVerified: payload.email_verified === "true",
  };
};
