import { Router } from "express";
import type pg from "pg";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";
import { requireAuth } from "../../../http/middleware/auth/requireAuth.js";
import { createJourneyController } from "../controller/write/createJourneyController.js";

export const createJourneysRoutes = (pool: pg.Pool, auth: AuthConfig): Router => {
  const router = Router();

  router.post("/", requireAuth(auth), createJourneyController(pool));

  return router;
};
