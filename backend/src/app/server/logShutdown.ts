export const logShutdown = (signal: string): void => {
  process.stdout.write(`Received ${signal}, shutting down\n`);
};
