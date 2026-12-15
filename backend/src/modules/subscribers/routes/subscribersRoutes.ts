import { Router } from "express";
import type pg from "pg";
import { subscribeNewsletterController } from "../controller/write/subscribeNewsletterController.js";

export const createSubscribersRoutes = (pool: pg.Pool): Router => {
  const router = Router();

  router.post("/", subscribeNewsletterController(pool));

  return router;
};
