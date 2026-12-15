import { Router } from "express";
import { notImplementedRoute } from "../../../http/handlers/notImplementedRoute.js";

export const founderDropsRoutes = Router();

founderDropsRoutes.get("/", notImplementedRoute("Founder drops list endpoint is not implemented yet"));
founderDropsRoutes.get("/:slug", notImplementedRoute("Founder drop detail endpoint is not implemented yet"));
