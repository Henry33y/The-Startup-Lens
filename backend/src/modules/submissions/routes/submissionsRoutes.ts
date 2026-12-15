import { Router } from "express";
import type pg from "pg";
import { createSubmissionController } from "../controller/write/createSubmissionController.js";

export const createSubmissionsRoutes = (pool: pg.Pool): Router => {
  const router = Router();

  router.post("/", createSubmissionController(pool));

  return router;
};
