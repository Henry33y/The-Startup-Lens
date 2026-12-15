import { Router } from "express";
import { notImplementedRoute } from "../../../http/handlers/notImplementedRoute.js";

export const eventsRoutes = Router();

eventsRoutes.get("/", notImplementedRoute("Events list endpoint is not implemented yet"));
