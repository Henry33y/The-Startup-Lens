import { createApp } from "./app/createApp.js";
import { logShutdown } from "./app/server/logShutdown.js";
import { logStartup } from "./app/server/logStartup.js";
import { loadEnv } from "./config/env/loadEnv.js";
import { closePool, createPool } from "./db/pool/index.js";

const env = loadEnv();
const app = createApp(env);
const pool = createPool(env);

const server = app.listen(env.port, () => {
  logStartup(env.port);
});

const shutdown = async (signal: string): Promise<void> => {
  logShutdown(signal);
  server.close(() => {
    void closePool(pool).finally(() => {
      process.exit(0);
    });
  });
};

process.on("SIGINT", () => {
  void shutdown("SIGINT");
});

process.on("SIGTERM", () => {
  void shutdown("SIGTERM");
});
