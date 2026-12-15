export const logStartup = (port: number): void => {
  // Plain stdout for boot; a structured logger can replace this when request logging lands.
  process.stdout.write(`API listening on http://localhost:${port}\n`);
};
