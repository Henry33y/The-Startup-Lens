import type { Express } from "express";
import type pg from "pg";
import type { AuthConfig } from "../../config/auth/loadAuthConfig.js";
import { createAuthRoutes } from "../../modules/auth/routes/authRoutes.js";
import { buildersRoutes } from "../../modules/builders/routes/buildersRoutes.js";
import { connectionsRoutes } from "../../modules/connections/routes/connectionsRoutes.js";
import { contactRoutes } from "../../modules/contact/routes/contactRoutes.js";
import { eventsRoutes } from "../../modules/events/routes/eventsRoutes.js";
import { founderDropsRoutes } from "../../modules/founder-drops/routes/founderDropsRoutes.js";
import { journeysRoutes } from "../../modules/journeys/routes/journeysRoutes.js";
import { startupsRoutes } from "../../modules/startups/routes/startupsRoutes.js";
import { storiesRoutes } from "../../modules/stories/routes/storiesRoutes.js";
import { submissionsRoutes } from "../../modules/submissions/routes/submissionsRoutes.js";
import { subscribersRoutes } from "../../modules/subscribers/routes/subscribersRoutes.js";

type RouteDeps = {
  pool: pg.Pool;
  auth: AuthConfig;
};

// Route registration stays in one place so createApp remains a composition root
// instead of growing into a long list of inline mounts.
export const registerRoutes = (app: Express, deps: RouteDeps): void => {
  app.use("/api/auth", createAuthRoutes(deps.pool, deps.auth));
  app.use("/api/builders", buildersRoutes);
  app.use("/api/startups", startupsRoutes);
  app.use("/api/journeys", journeysRoutes);
  app.use("/api/connections", connectionsRoutes);
  app.use("/api/stories", storiesRoutes);
  app.use("/api/founder-drops", founderDropsRoutes);
  app.use("/api/events", eventsRoutes);
  app.use("/api/submissions", submissionsRoutes);
  app.use("/api/contact", contactRoutes);
  app.use("/api/newsletter", subscribersRoutes);
};
