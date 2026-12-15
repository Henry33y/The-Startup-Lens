import { Router } from "express";
import type pg from "pg";
import { createContactMessageController } from "../controller/write/createContactMessageController.js";

export const createContactRoutes = (pool: pg.Pool): Router => {
  const router = Router();

  router.post("/", createContactMessageController(pool));

  return router;
};
