import { createRequestHandler } from "@remix-run/node";
import * as build from "./build/index.js";

const handler = createRequestHandler({
  build,
  mode: process.env.NODE_ENV,
});

const port = process.env.PORT || 3000;

const server = Bun.serve({
  port,
  fetch: handler,
});

console.log(`Server is running on http://localhost:${port}`);
