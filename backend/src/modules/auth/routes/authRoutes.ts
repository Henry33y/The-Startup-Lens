import { Router } from "express";
import { notImplementedRoute } from "../../../http/handlers/notImplementedRoute.js";

export const authRoutes = Router();

authRoutes.post("/signup", notImplementedRoute("Signup endpoint is not implemented yet"));
authRoutes.post("/login", notImplementedRoute("Login endpoint is not implemented yet"));
authRoutes.post("/google", notImplementedRoute("Google auth endpoint is not implemented yet"));
authRoutes.get("/me", notImplementedRoute("Current user endpoint is not implemented yet"));
