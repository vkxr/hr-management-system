import * as path from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import AutoLoad from "@fastify/autoload";
import type { FastifyInstance, FastifyPluginOptions } from "fastify";
import rawBody from "fastify-raw-body";

export async function app(
  fastify: FastifyInstance,
  opts: FastifyPluginOptions,
) {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);

  // Auto-load plugins
  fastify.register(AutoLoad, {
    dir: path.join(__dirname, "plugins"),
    options: { ...opts },
  });

  fastify.register(rawBody, {
    field: "rawBody",
    global: false,
    encoding: "utf8",
    runFirst: true,
  });

  // Auto-load routes
  fastify.register(AutoLoad, {
    dir: path.join(__dirname, "routes"),
    options: { prefix: "/api" }, // Global prefix for all routes
  });
}
