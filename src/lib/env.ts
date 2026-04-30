import { createEnv } from "@t3-oss/env-core";
import "dotenv/config";
import { z } from "zod";

export const env = createEnv({
  server: {
    // Node Environment
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),

    PORT: z
      .string()
      .transform((s) => parseInt(s, 10))
      .default(5000),

    HOST: z.string().default("0.0.0.0"),

    CORS_ORIGIN: z.string().default("*"),

    SERVER_BASE_URL: z.string().url(),
    CLIENT_BASE_URL: z.string().url(),

    // Admin Credentials
    ADMIN_EMAIL: z.string().email(),
    ADMIN_PASS: z.string().min(6),

    // Logger
    LOGGER_LEVEL: z
      .enum(["silent", "trace", "debug", "info", "warn", "error", "fatal"])
      .default("info"),

    LOGGER_TARGET: z
      .enum(["pino-pretty", "pino/file"])
      .default("pino-pretty"),

    // Database
    DATABASE_URL: z.string().url(),

    // JWT
    JWT_ACCESS_SECRET: z.string().min(1),
    JWT_REFRESH_SECRET: z.string().min(1),

    JWT_ACCESS_EXPIRES_IN: z.string().default("2h"),
    JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),

    // Email / SMTP (for OTP, password reset, onboarding)
    EMAIL_FROM: z.string().email(),

    SMTP_HOST: z.string().min(1),
    SMTP_PORT: z.coerce.number().int().positive(),
    SMTP_USER: z.string().min(1),
    SMTP_PASS: z.string().min(1),
  },

  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});