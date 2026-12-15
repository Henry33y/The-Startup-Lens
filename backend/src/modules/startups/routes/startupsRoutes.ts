import { Router } from "express";
import type pg from "pg";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";
import { requireAuth } from "../../../http/middleware/auth/requireAuth.js";
import { getStartupBySlugController } from "../controller/read/getStartupBySlugController.js";
import { listStartupsController } from "../controller/read/listStartupsController.js";
import { cheerStartupController } from "../controller/write/cheerStartupController.js";
import { createStartupController } from "../controller/write/createStartupController.js";
import { updateStartupController } from "../controller/write/updateStartupController.js";

export const createStartupsRoutes = (pool: pg.Pool, auth: AuthConfig): Router => {
  const router = Router();

  router.get("/", listStartupsController(pool));
  router.get("/:slug", getStartupBySlugController(pool));
  router.post("/", requireAuth(auth), createStartupController(pool));
  router.put("/:id", requireAuth(auth), updateStartupController(pool));
  router.post("/:id/cheer", requireAuth(auth), cheerStartupController(pool));

  return router;
};
