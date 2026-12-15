import { Router } from "express";
import { notImplementedRoute } from "../../../http/handlers/notImplementedRoute.js";

export const connectionsRoutes = Router();

connectionsRoutes.get("/", notImplementedRoute("Connections list endpoint is not implemented yet"));
connectionsRoutes.post("/", notImplementedRoute("Connection create endpoint is not implemented yet"));
connectionsRoutes.patch("/:id", notImplementedRoute("Connection update endpoint is not implemented yet"));
