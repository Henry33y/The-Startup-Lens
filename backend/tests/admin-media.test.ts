import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, test } from "node:test";
import type pg from "pg";
import { createApp } from "../src/app/createApp.js";
import type { AuthConfig } from "../src/config/auth/loadAuthConfig.js";
import { parseAvatarUpload } from "../src/modules/media/mediaRoutes.js";
import { signAccessToken } from "../src/modules/auth/token/signAccessToken.js";

const ADMIN_ID = "11111111-1111-4111-8111-111111111111";
const BUILDER_ID = "22222222-2222-4222-8222-222222222222";
const MEDIA_ID = "33333333-3333-4333-8333-333333333333";
const jpeg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(64, 7)]);

const users = new Map([
  [ADMIN_ID, { id: ADMIN_ID, email: "admin@example.com", password_hash: null, display_name: "Admin", provider: "google", role: "admin", created_at: new Date() }],
  [BUILDER_ID, { id: BUILDER_ID, email: "builder@example.com", password_hash: null, display_name: "Builder", provider: "email", role: "builder", created_at: new Date() }],
]);
let mediaRow: Record<string, unknown> | null = null;
let builderAvatar = "";
const content = new Map<string, Record<string, unknown>>();

const pool = {
  query: async (text: string, params: unknown[] = []) => {
    if (text.includes("FROM users") && text.includes("WHERE id = $1")) {
      const user = users.get(String(params[0]));
      return { rows: user ? [user] : [], rowCount: user ? 1 : 0 };
    }
    if (text.includes("UPDATE users SET role = 'admin'")) {
      const user = users.get(String(params[0]))!;
      user.role = "admin";
      return { rows: [user], rowCount: 1 };
    }
    if (text.includes("INSERT INTO media_assets")) {
      mediaRow = { id: MEDIA_ID, content_type: params[1], byte_size: params[2], data: params[3] };
      return { rows: [{ id: MEDIA_ID }], rowCount: 1 };
    }
    if (text.includes("UPDATE builders SET avatar_url")) {
      builderAvatar = String(params[1]);
      return { rows: [{ id: "builder-row" }], rowCount: 1 };
    }
    if (text.includes("DELETE FROM media_assets")) return { rows: [], rowCount: 0 };
    if (text.includes("FROM media_assets") && !text.includes("site_content_sections")) return { rows: mediaRow ? [mediaRow] : [], rowCount: mediaRow ? 1 : 0 };
    if (text.includes("AS users") && text.includes("site_content_sections")) {
      return { rows: [{ users: "2", admins: "1", builders: "1", featured_builders: "0", startups: "0", pending_startups: "0", published_startups: "0", stories: "0", published_stories: "0", founder_drops: "0", events: "0", submissions: "0", pending_submissions: "0", contact_messages: "0", newsletter_subscribers: "0", site_content_sections: String(content.size), media_assets: mediaRow ? "1" : "0" }], rowCount: 1 };
    }
    if (text.includes("FROM users ORDER BY")) return { rows: [...users.values()], rowCount: users.size };
    if (text.includes("INSERT INTO site_content")) {
      const row = { key: params[0], section: params[1], content: JSON.parse(String(params[2])), updated_at: new Date() };
      content.set(String(params[0]), row);
      return { rows: [row], rowCount: 1 };
    }
    if (text.includes("FROM site_content")) {
      const rows = [...content.values()];
      return { rows, rowCount: rows.length };
    }
    if (text.includes("UPDATE stories SET")) {
      return { rows: [{ id: params[0], featured: params[1] }], rowCount: 1 };
    }
    return { rows: [], rowCount: 0 };
  },
} as unknown as pg.Pool;

const auth: AuthConfig = {
  jwtSecret: "test-secret",
  jwtCookieName: "tsl_access",
  jwtExpiresInSeconds: 3600,
  cookieSecure: false,
  cookieSameSite: "lax",
  adminEmails: ["admin@example.com"],
};
const env = { port: 0, corsOrigins: ["http://localhost:3000"], nodeEnv: "test", databaseUrl: "postgres://unused" };
const server = createApp({ env, auth, pool }).listen(0);
await new Promise<void>((resolve) => server.once("listening", resolve));
const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
after(() => server.close());

const cookieFor = (id: string, role: "builder" | "admin" = "builder") =>
  `${auth.jwtCookieName}=${signAccessToken({ sub: id, role }, auth)}`;

test("avatar upload validation rejects mismatched and oversized data", () => {
  assert.throws(() => parseAvatarUpload("image/png", jpeg.toString("base64")), /does not match/);
  assert.throws(() => parseAvatarUpload("image/gif", jpeg.toString("base64")), /JPEG, PNG or WebP/);
  assert.equal(parseAvatarUpload("image/jpeg", jpeg.toString("base64")).length, jpeg.length);
});

test("avatar upload requires auth, saves to DB, updates builder, media is public with cache headers", async () => {
  const unauth = await fetch(`${base}/api/media/avatar`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contentType: "image/jpeg", dataBase64: jpeg.toString("base64") }),
  });
  assert.equal(unauth.status, 401);

  const saved = await fetch(`${base}/api/media/avatar`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: cookieFor(BUILDER_ID) },
    body: JSON.stringify({ contentType: "image/jpeg", dataBase64: jpeg.toString("base64") }),
  });
  assert.equal(saved.status, 201);
  const body = await saved.json() as { data: { media: { url: string } } };
  assert.match(body.data.media.url, new RegExp(`/api/media/${MEDIA_ID}$`));
  assert.equal(builderAvatar, body.data.media.url);

  const media = await fetch(`${base}/api/media/${MEDIA_ID}`);
  assert.equal(media.status, 200);
  assert.equal(media.headers.get("content-type"), "image/jpeg");
  assert.match(media.headers.get("cache-control") ?? "", /immutable/);
  assert.equal(Buffer.from(await media.arrayBuffer()).equals(jpeg), true);
});

test("admin access requires existing DB admin role; listed builder is forbidden", async () => {
  const forbidden = await fetch(`${base}/api/admin/overview`, { headers: { Cookie: cookieFor(BUILDER_ID) } });
  assert.equal(forbidden.status, 403);

  const allowed = await fetch(`${base}/api/admin/overview`, { headers: { Cookie: cookieFor(ADMIN_ID) } });
  assert.equal(allowed.status, 200);
  assert.equal(users.get(ADMIN_ID)?.role, "admin");
  const body = await allowed.json() as { data: { overview: { users: number } } };
  assert.equal(body.data.overview.users, 2);
});

test("admin can save site content and public endpoint returns it", async () => {
  const saved = await fetch(`${base}/api/site-content/home.hero`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Cookie: cookieFor(ADMIN_ID, "admin") },
    body: JSON.stringify({ content: { headlineLead: "Hello", visible: true } }),
  });
  assert.equal(saved.status, 200);

  const rejected = await fetch(`${base}/api/site-content/not.a.section`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Cookie: cookieFor(ADMIN_ID, "admin") },
    body: JSON.stringify({ content: {} }),
  });
  assert.equal(rejected.status, 400);

  const pub = await fetch(`${base}/api/site-content?keys=home.hero`);
  const body = await pub.json() as { data: { content: Record<string, { headlineLead: string }> } };
  assert.equal(body.data.content["home.hero"]?.headlineLead, "Hello");
});
