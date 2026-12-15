import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, test } from "node:test";
import type pg from "pg";
import { createApp } from "../src/app/createApp.js";
import type { AuthConfig } from "../src/config/auth/loadAuthConfig.js";
import { AppError } from "../src/http/errors/AppError.js";
import { readUuid } from "../src/http/validation/uuid/readUuid.js";

const env = {
  port: 0,
  corsOrigin: "*",
  nodeEnv: "test",
  databaseUrl: "postgres://unused",
};

const auth: AuthConfig = {
  jwtSecret: "test-secret",
  jwtCookieName: "tsl_access",
  jwtExpiresInSeconds: 3600,
  cookieSecure: false,
  cookieSameSite: "lax",
};

// Route wiring can be verified without Postgres by returning empty result sets.
// Database-backed behavior still needs a migration-backed integration run.
const pool = {
  query: async () => ({ rows: [] }),
} as unknown as pg.Pool;

const server = createApp({ env, auth, pool }).listen(0);
await new Promise<void>((resolve) => server.once("listening", resolve));

const address = server.address() as AddressInfo;
const baseUrl = `http://127.0.0.1:${address.port}`;

after(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
});

test("health response omits the errors field on success", async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  const body = (await response.json()) as Record<string, unknown>;

  assert.equal(response.status, 200);
  assert.equal(body.status, "success");
  assert.equal("errors" in body, false);
  assert.equal("data" in body, true);
});

test("validation response omits the data field on error", async () => {
  const response = await fetch(`${baseUrl}/api/builders?stage=Unknown`);
  const body = (await response.json()) as Record<string, unknown>;

  assert.equal(response.status, 400);
  assert.equal(body.status, "error");
  assert.equal(body.code, "VALIDATION_ERROR");
  assert.equal("data" in body, false);
  assert.equal("errors" in body, true);
});

test("protected routes reject requests without an access cookie", async () => {
  const response = await fetch(`${baseUrl}/api/connections`);
  const body = (await response.json()) as Record<string, unknown>;

  assert.equal(response.status, 401);
  assert.equal(body.code, "AUTH_REQUIRED");
  assert.equal("data" in body, false);
});

test("zero page size is rejected before querying", async () => {
  const response = await fetch(`${baseUrl}/api/builders?limit=0`);
  const body = (await response.json()) as Record<string, unknown>;

  assert.equal(response.status, 400);
  assert.equal(body.code, "VALIDATION_ERROR");
  assert.deepEqual((body.errors as Record<string, string[]>).limit, [
    "Must be a positive integer",
  ]);
});

test("uuid boundary rejects malformed identifiers", () => {
  assert.throws(
    () => readUuid("not-a-uuid", "id"),
    (error: unknown) => error instanceof AppError && error.code === "VALIDATION_ERROR",
  );
});
