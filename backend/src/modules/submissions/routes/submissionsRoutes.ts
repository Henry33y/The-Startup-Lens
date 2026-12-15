import { Router } from "express";
import { notImplementedRoute } from "../../../http/handlers/notImplementedRoute.js";

export const submissionsRoutes = Router();

submissionsRoutes.post("/", notImplementedRoute("Submission create endpoint is not implemented yet"));
