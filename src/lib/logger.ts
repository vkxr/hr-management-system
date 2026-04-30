import pino from "pino";
import { env } from "./env";

const pinoLogger = {
  target: env.LOGGER_TARGET,
};

const loggerTargets = [pinoLogger];

export const loggerOptions = {
  level: env.LOGGER_LEVEL,
  transport: {
    targets: loggerTargets,
    options: { colorize: true, translateTime: true },
  },
};

export const logger = pino(loggerOptions);

export default logger;
