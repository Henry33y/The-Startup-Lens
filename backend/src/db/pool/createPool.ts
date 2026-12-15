import pg from "pg";
import type { AppEnv } from "../../config/env/loadEnv.js";

const { Pool } = pg;

// Pool is created once at boot and shared. Per-request clients would leak
// connections under load and make graceful shutdown harder to coordinate.
export const createPool = (env: AppEnv): pg.Pool => {
  return new Pool({
    connectionString: env.databaseUrl,
  });
};
