import { Router } from "express";
import { notImplementedRoute } from "../../../http/handlers/notImplementedRoute.js";

export const buildersRoutes = Router();

buildersRoutes.get("/", notImplementedRoute("Builders list endpoint is not implemented yet"));
buildersRoutes.get("/me/matches", notImplementedRoute("Builder matches endpoint is not implemented yet"));
buildersRoutes.put("/me", notImplementedRoute("Builder profile update endpoint is not implemented yet"));
buildersRoutes.get("/:username/journeys", notImplementedRoute("Builder journeys endpoint is not implemented yet"));
buildersRoutes.get("/:username", notImplementedRoute("Builder profile endpoint is not implemented yet"));
