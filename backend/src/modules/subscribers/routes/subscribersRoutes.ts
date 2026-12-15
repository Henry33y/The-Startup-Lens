import { Router } from "express";
import { notImplementedRoute } from "../../../http/handlers/notImplementedRoute.js";

export const subscribersRoutes = Router();

subscribersRoutes.post("/", notImplementedRoute("Newsletter subscribe endpoint is not implemented yet"));
