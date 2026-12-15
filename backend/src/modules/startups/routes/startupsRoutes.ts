import { Router } from "express";
import { notImplementedRoute } from "../../../http/handlers/notImplementedRoute.js";

export const startupsRoutes = Router();

startupsRoutes.get("/", notImplementedRoute("Startups list endpoint is not implemented yet"));
startupsRoutes.get("/:slug", notImplementedRoute("Startup detail endpoint is not implemented yet"));
startupsRoutes.post("/", notImplementedRoute("Startup create endpoint is not implemented yet"));
startupsRoutes.put("/:id", notImplementedRoute("Startup update endpoint is not implemented yet"));
startupsRoutes.post("/:id/cheer", notImplementedRoute("Startup cheer endpoint is not implemented yet"));
