import type pg from "pg";

// Separate close helper so shutdown paths (SIGTERM, fatal boot) call the same
// drain logic instead of each reaching into pool internals.
export const closePool = async (pool: pg.Pool): Promise<void> => {
  await pool.end();
};
