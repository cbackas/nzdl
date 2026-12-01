import "./logging.ts";
import { config } from "./config.ts";
// Imported for its side effect: opens the database and runs migrations before the server starts.
import "./db/index.ts";
import { app } from "./http/server.tsx";

console.info("Starting nzdl");
console.debug("Config:", config);

const server = Bun.serve({ port: config.port, development: config.isDev, fetch: app.fetch });
console.info(`nzdl started: ${server.url}`);
