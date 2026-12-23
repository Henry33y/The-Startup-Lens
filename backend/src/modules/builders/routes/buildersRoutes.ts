import { Router } from "express";
import type pg from "pg";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";
import { requireAuth } from "../../../http/middleware/auth/requireAuth.js";
import { getBuilderByUsernameController } from "../controller/read/getBuilderByUsernameController.js";
import { getBuilderMatchesController } from "../controller/read/getBuilderMatchesController.js";
import { getMyBuilderController } from "../controller/read/getMyBuilderController.js";
import { listBuildersController } from "../controller/read/listBuildersController.js";
import { listBuilderJourneysController } from "../controller/journeys/listBuilderJourneysController.js";
import { createBuilderController } from "../controller/write/createBuilderController.js";
import { updateBuilderController } from "../controller/write/updateBuilderController.js";

export const createBuildersRoutes = (pool: pg.Pool, auth: AuthConfig): Router => {
  const router = Router();

  router.get("/", listBuildersController(pool));
  // Static /me paths must come before /:username so they are not captured as a username.
  router.get("/me", requireAuth(auth), getMyBuilderController(pool));
  router.post("/me", requireAuth(auth), createBuilderController(pool));
  router.get("/me/matches", requireAuth(auth), getBuilderMatchesController(pool));
  router.put("/me", requireAuth(auth), updateBuilderController(pool));
  router.get("/:username/journeys", listBuilderJourneysController(pool));
  router.get("/:username", getBuilderByUsernameController(pool));

  return router;
};
