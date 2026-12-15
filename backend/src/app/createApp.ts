import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Express } from "express";
import type { AppEnv } from "../config/env/loadEnv.js";
import { errorHandler } from "../http/middleware/errorHandler.js";
import { notFoundHandler } from "../http/middleware/notFoundHandler.js";
import { requestId } from "../http/middleware/requestId.js";
import { healthRoute } from "./health/healthRoute.js";
import { registerRoutes } from "./routes/registerRoutes.js";

export const createApp = (env: AppEnv): Express => {
  const app = express();

  app.disable("x-powered-by");
  app.use(requestId);
  app.use(
    cors({
      origin: env.corsOrigin,
      credentials: true,
    }),
  );
  // Cookie parser before routes so auth middleware can read the JWT cookie.
  app.use(cookieParser());
  // JSON body limit is explicit so large accidental payloads fail fast.
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", healthRoute);
  registerRoutes(app);

  // Not-found and error handlers must stay last so they catch every route above.
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
