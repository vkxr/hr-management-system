import process from "node:process";
import type { FastifyInstance } from "fastify";
import Fastify from "fastify";
import { app } from "@/app";
import { env } from "@/lib/env";
import { loggerOptions } from "@/lib/logger";
import { uniqueId } from "@/utils/id";

const host = env.HOST;
const port = env.PORT;

// Instantiate Fastify
const server = Fastify({
  logger: loggerOptions,
  genReqId: () => uniqueId(),
});

// Register application with plugin and routes.
server.register(app);

// Start server.
server.listen({ port, host });

function setupGracefulShutdown(fastify: FastifyInstance) {
  const listeners = ["SIGINT", "SIGTERM"];
  for (const signal of listeners) {
    process.once(signal, async () => {
      await fastify.close();
      process.exit(0);
    });
  }
}

setupGracefulShutdown(server);
