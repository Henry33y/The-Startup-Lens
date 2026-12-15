import { Router } from "express";
import type pg from "pg";
import { listEventsController } from "../controller/read/listEventsController.js";

export const createEventsRoutes = (pool: pg.Pool): Router => {
  const router = Router();

  router.get("/", listEventsController(pool));

  return router;
};
