import { AppError } from "../../../http/errors/AppError.js";
import type { GoogleIdentity } from "./GoogleIdentity.js";

type GoogleTokenInfo = {
  aud?: string;
  email?: string;
  email_verified?: string | boolean;
  exp?: string;
  iss?: string;
  name?: string;
  given_name?: string;
  family_name?: string;
  sub?: string;
};

const TOKENINFO_URL = "https://oauth2.googleapis.com/tokeninfo";
const GOOGLE_ISSUERS = new Set(["accounts.google.com", "https://accounts.google.com"]);

const invalidToken = (): AppError =>
  new AppError({
    statusCode: 401,
    code: "INVALID_GOOGLE_TOKEN",
    message: "Google sign-in token is invalid",
  });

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

  let response: Response;
  try {
    response = await fetch(`${TOKENINFO_URL}?id_token=${encodeURIComponent(idToken)}`);
  } catch {
    throw new AppError({
      statusCode: 502,
      code: "GOOGLE_AUTH_UNAVAILABLE",
      message: "Google authentication is temporarily unavailable",
    });
  }

  if (!response.ok) {
    throw invalidToken();
  }

  let payload: GoogleTokenInfo;
  try {
    payload = (await response.json()) as GoogleTokenInfo;
  } catch {
    throw invalidToken();
  }

  const expiresAtSeconds = Number(payload.exp);
  if (
    payload.aud !== clientId ||
    !payload.iss ||
    !GOOGLE_ISSUERS.has(payload.iss) ||
    !payload.sub ||
    !Number.isFinite(expiresAtSeconds) ||
    expiresAtSeconds * 1000 <= Date.now()
  ) {
    throw invalidToken();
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
    subject: payload.sub,
    email,
    displayName,
    emailVerified: payload.email_verified === true || payload.email_verified === "true",
  };
};
