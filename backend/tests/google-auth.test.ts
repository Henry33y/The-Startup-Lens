import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import type pg from "pg";
import { AppError } from "../src/http/errors/AppError.js";
import { googleAuth } from "../src/modules/auth/service/google/googleAuth.js";

const CLIENT_ID = "1234567890-example.apps.googleusercontent.com";
const originalFetch = globalThis.fetch;

type QueryCall = {
  text: string;
  params?: unknown[];
};

const userRow = {
  id: "55555555-5555-4555-8555-555555555555",
  email: "ama@example.com",
  password_hash: null,
  display_name: "Ama Mensah",
  provider: "google",
  role: "builder",
  created_at: new Date("2026-01-01T00:00:00.000Z"),
};

function mockGoogleToken(overrides: Record<string, unknown> = {}): void {
  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({
        aud: CLIENT_ID,
        email: "Ama@Example.com",
        email_verified: "true",
        exp: String(Math.floor(Date.now() / 1000) + 3600),
        iss: "https://accounts.google.com",
        name: "Ama Mensah",
        sub: "google-subject-123",
        ...overrides,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      },
    );
}

function mockPool(existingUser: typeof userRow | null): {
  pool: pg.Pool;
  calls: QueryCall[];
} {
  const calls: QueryCall[] = [];
  const pool = {
    query: async (text: string, params?: unknown[]) => {
      calls.push({ text, params });

      if (text.includes("FROM users")) {
        return { rows: existingUser ? [existingUser] : [] };
      }
      if (text.includes("INSERT INTO users")) {
        return { rows: [userRow] };
      }
      if (text.includes("UPDATE users")) {
        return {
          rows: [
            {
              ...existingUser,
              provider: "google",
            },
          ],
        };
      }
      return { rows: [] };
    },
  } as unknown as pg.Pool;

  return { pool, calls };
}

afterEach(() => {
  globalThis.fetch = originalFetch;
});

test("Google sign-up creates a passwordless builder account", async () => {
  mockGoogleToken();
  const { pool, calls } = mockPool(null);

  const user = await googleAuth(pool, {
    idToken: "valid-token",
    googleClientId: CLIENT_ID,
  });

  assert.equal(user.email, "ama@example.com");
  assert.equal(user.provider, "google");
  assert.equal(user.passwordHash, null);
  assert.deepEqual(calls[1]?.params, [
    "ama@example.com",
    null,
    "Ama Mensah",
    "google",
    "builder",
  ]);
});

test("Google sign-in links an existing email account without clearing its password", async () => {
  mockGoogleToken();
  const existing = {
    ...userRow,
    password_hash: "existing-password-hash",
    provider: "email" as const,
  };
  const { pool, calls } = mockPool(existing);

  const user = await googleAuth(pool, {
    idToken: "valid-token",
    googleClientId: CLIENT_ID,
  });

  assert.equal(user.provider, "google");
  assert.equal(user.passwordHash, "existing-password-hash");
  assert.match(calls[1]?.text ?? "", /COALESCE\(\$4, password_hash\)/);
  assert.equal(calls[1]?.params?.[3], null);
});

test("Google sign-in rejects a token issued for another client", async () => {
  mockGoogleToken({ aud: "another-client.apps.googleusercontent.com" });
  const { pool } = mockPool(null);

  await assert.rejects(
    googleAuth(pool, { idToken: "valid-token", googleClientId: CLIENT_ID }),
    (error: unknown) =>
      error instanceof AppError && error.code === "INVALID_GOOGLE_TOKEN",
  );
});

test("Google sign-in rejects an unverified Google email", async () => {
  mockGoogleToken({ email_verified: "false" });
  const { pool } = mockPool(null);

  await assert.rejects(
    googleAuth(pool, { idToken: "valid-token", googleClientId: CLIENT_ID }),
    (error: unknown) =>
      error instanceof AppError && error.code === "GOOGLE_EMAIL_NOT_VERIFIED",
  );
});

test("Google sign-in reports missing server configuration", async () => {
  const { pool } = mockPool(null);

  await assert.rejects(
    googleAuth(pool, { idToken: "valid-token" }),
    (error: unknown) =>
      error instanceof AppError && error.code === "GOOGLE_AUTH_NOT_CONFIGURED",
  );
});
