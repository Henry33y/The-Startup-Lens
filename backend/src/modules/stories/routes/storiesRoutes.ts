import { Router } from "express";
import { notImplementedRoute } from "../../../http/handlers/notImplementedRoute.js";

export const storiesRoutes = Router();

storiesRoutes.get("/", notImplementedRoute("Stories list endpoint is not implemented yet"));
storiesRoutes.get("/:slug", notImplementedRoute("Story detail endpoint is not implemented yet"));
