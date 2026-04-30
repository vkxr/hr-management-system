import { PrismaPg } from "@prisma/adapter-pg";
import type { FastifyInstance } from "fastify";
import fastifyPlugin from "fastify-plugin";
import { env } from "@/lib/env";
import { PrismaClient } from "@/db/src/generated/prisma/client";

declare module "fastify" {
  interface FastifyInstance {
    prisma: PrismaClient;
  }
}

export default fastifyPlugin(
  async (fastify: FastifyInstance) => {
    const connectionString = env.DATABASE_URL;

    const adapter = new PrismaPg({ connectionString });
    const prisma = new PrismaClient({ adapter });

    await  prisma.$connect();

    fastify.decorate("prisma", prisma);

    fastify.addHook("onClose", async (fastify) => {
      await fastify.prisma.$disconnect();
    });
  },
  {
    name: "prisma",
  },
);
