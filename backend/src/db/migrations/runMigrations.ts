import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "../../config/env/loadEnv.js";
import { closePool, createPool } from "../pool/index.js";

// Migrations run in filename order inside a single connection. Each file is
// executed as-is; the SQL uses IF NOT EXISTS/DO guards so re-runs are safe.
const runMigrations = async (): Promise<void> => {
  const env = loadEnv();
  const pool = createPool(env);
  const currentDir = path.dirname(fileURLToPath(import.meta.url));
  const migrationsDir = path.join(currentDir, "sql", "init");

  const files = (await readdir(migrationsDir))
    .filter((file) => file.endsWith(".sql"))
    .sort();

  const client = await pool.connect();

  try {
    for (const file of files) {
      const sql = await readFile(path.join(migrationsDir, file), "utf8");
      await client.query(sql);
      process.stdout.write(`applied ${file}\n`);
    }
  } finally {
    client.release();
    await closePool(pool);
  }
};

runMigrations().catch((error: unknown) => {
  // CLI entry point: printing the error and exiting non-zero is the right signal
  // for CI/shell callers. Request handlers use the envelope instead.
  const message = error instanceof Error ? error.message : "Migration failed";
  process.stderr.write(`${message}\n`);
  process.exit(1);
});
