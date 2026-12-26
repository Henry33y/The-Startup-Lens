import "dotenv/config";

// Centralizing env reads so handlers/services don't reach for process.env directly.
// Defaults are only safe for local dev; production must provide real values.
const DEFAULT_PORT = 4000;
const DEFAULT_CORS_ORIGIN = "http://localhost:3000";
const DEFAULT_NODE_ENV = "development";
const DEFAULT_DATABASE_URL = "postgres://tsl:tsl@localhost:5432/the_startup_lens";

export type AppEnv = {
  port: number;
  corsOrigins: string[];
  nodeEnv: string;
  databaseUrl: string;
};

export const loadEnv = (): AppEnv => {
  const portValue = Number(process.env.PORT ?? DEFAULT_PORT);

  // Falling back to the default port when the value is missing or malformed keeps
  // local boot predictable. A NaN port would crash listen() with a vague error.
  const port = Number.isFinite(portValue) && portValue > 0 ? portValue : DEFAULT_PORT;

  const nodeEnv = process.env.NODE_ENV ?? DEFAULT_NODE_ENV;
  if (nodeEnv === "production" && !process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required in production");
  }

  return {
    port,
    corsOrigins: (process.env.CORS_ORIGIN ?? DEFAULT_CORS_ORIGIN)
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
    nodeEnv,
    databaseUrl: process.env.DATABASE_URL ?? DEFAULT_DATABASE_URL,
  };
};
