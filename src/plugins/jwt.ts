import type { JWT } from "@fastify/jwt";

import { fastifyJwt } from "@fastify/jwt";
import fastifyPlugin from "fastify-plugin";

import { env } from "@/lib/env";

export interface UserPayload {
  userId: number;
  email: string;
  role: number;
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    user: UserPayload;
  }
}

declare module "fastify" {
  interface FastifyRequest {
    jwt: JWT;
  }
}

export default fastifyPlugin(async (fastify) => {
  fastify.register(fastifyJwt, { secret: env.JWT_ACCESS_SECRET });

  fastify.addHook("preHandler", (req, _res, done) => {
    req.jwt = fastify.jwt;
    done();
  });
});
