import { Router } from "express";
import { notImplementedRoute } from "../../../http/handlers/notImplementedRoute.js";

export const contactRoutes = Router();

contactRoutes.post("/", notImplementedRoute("Contact create endpoint is not implemented yet"));
