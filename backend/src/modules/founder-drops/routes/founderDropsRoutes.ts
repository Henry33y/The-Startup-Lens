import { Router } from "express";
import type pg from "pg";
import { listFounderDropsController } from "../controller/read/listFounderDropsController.js";
import { getFounderDropBySlugController } from "../controller/read/getFounderDropBySlugController.js";

export const createFounderDropsRoutes = (pool: pg.Pool): Router => {
  const router = Router();

  router.get("/", listFounderDropsController(pool));
  router.get("/:slug", getFounderDropBySlugController(pool));

  return router;
};
