import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Express } from "express";
import type pg from "pg";
import type { AuthConfig } from "../config/auth/loadAuthConfig.js";
import type { AppEnv } from "../config/env/loadEnv.js";
import { errorHandler } from "../http/middleware/errorHandler.js";
import { notFoundHandler } from "../http/middleware/notFoundHandler.js";
import { requestId } from "../http/middleware/requestId.js";
import { rateLimit } from "../http/middleware/rateLimit.js";
import { healthRoute } from "./health/healthRoute.js";
import { registerRoutes } from "./routes/registerRoutes.js";

type AppDeps = {
  env: AppEnv;
  auth: AuthConfig;
  pool: pg.Pool;
};

export const createApp = (deps: AppDeps): Express => {
  const app = express();

  app.disable("x-powered-by");
  app.set("trust proxy", 1);
  if (deps.env.nodeEnv === "production") app.set("trust proxy", 1);
  app.use(requestId);
  app.use(
    cors({
      origin: (origin, callback) => {
        // Non-browser clients do not send Origin. Browser requests are
        // credentialed, so only reflect exact origins from the allowlist.
        if (!origin || deps.env.corsOrigins.includes("*") || deps.env.corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(null, false);
      },
      credentials: true,
    }),
  );
  // Cookie parser before routes so auth middleware can read the JWT cookie.
  app.use(cookieParser());
  // JSON body limit is explicit so large accidental payloads fail fast.
  app.use(express.json({ limit: "1mb" }));

  const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });
  const formLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30 });
  app.use(["/api/auth/login", "/api/auth/signup", "/api/auth/google"], authLimiter);
  app.use(["/api/contact", "/api/submissions", "/api/newsletter"], formLimiter);

  app.get("/api/health", healthRoute);
  registerRoutes(app, { pool: deps.pool, auth: deps.auth });

  // Not-found and error handlers must stay last so they catch every route above.
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
