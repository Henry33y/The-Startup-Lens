import { Router } from "express";
import type pg from "pg";
import { getStoryBySlugController } from "../controller/read/getStoryBySlugController.js";
import { listStoriesController } from "../controller/read/listStoriesController.js";

export const createStoriesRoutes = (pool: pg.Pool): Router => {
  const router = Router();

  router.get("/", listStoriesController(pool));
  router.get("/:slug", getStoryBySlugController(pool));

  return router;
};
