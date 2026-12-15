import { Router } from "express";
import { notImplementedRoute } from "../../../http/handlers/notImplementedRoute.js";

export const journeysRoutes = Router();

journeysRoutes.post("/", notImplementedRoute("Journey create endpoint is not implemented yet"));
