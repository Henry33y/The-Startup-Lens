import { Router } from "express";
import type pg from "pg";
import type { AuthConfig } from "../../../config/auth/loadAuthConfig.js";
import { requireAuth } from "../../../http/middleware/auth/requireAuth.js";
import { googleController } from "../controller/google/googleController.js";
import { loginController } from "../controller/login/loginController.js";
import { logoutController } from "../controller/logout/logoutController.js";
import { meController } from "../controller/me/meController.js";
import { signupController } from "../controller/signup/signupController.js";

export const createAuthRoutes = (pool: pg.Pool, auth: AuthConfig): Router => {
  const router = Router();

  router.post("/signup", signupController(pool, auth));
  router.post("/login", loginController(pool, auth));
  router.post("/google", googleController(pool, auth));
  router.post("/logout", logoutController(auth));
  // /me is protected by cookie auth; the controller reads req.auth.id set by middleware.
  router.get("/me", requireAuth(auth), meController(pool, auth));

  return router;
};
