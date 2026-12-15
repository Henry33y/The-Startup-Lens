import { Router } from "express";
import type pg from "pg";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";
import { requireAuth } from "../../../http/middleware/auth/requireAuth.js";
import { listConnectionsController } from "../controller/read/listConnectionsController.js";
import { createConnectionController } from "../controller/write/createConnectionController.js";
import { updateConnectionStatusController } from "../controller/write/updateConnectionStatusController.js";

export const createConnectionsRoutes = (pool: pg.Pool, auth: AuthConfig): Router => {
  const router = Router();

  router.use(requireAuth(auth));
  router.get("/", listConnectionsController(pool));
  router.post("/", createConnectionController(pool));
  router.patch("/:id", updateConnectionStatusController(pool));

  return router;
};
