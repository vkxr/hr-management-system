import type { FastifyError } from "fastify";

type ErrorType =
    | "BAD_REQUEST"
    | "UNAUTHORIZED"
    | "FORBIDDEN"
    | "NOT_FOUND"
    | "CONFLICT"
    | "UNPROCESSABLE_ENTITY"
    | "INTERNAL_SERVER_ERROR";

const errorDetails: Record<
    ErrorType,
    { statusCode: number; code: string; defaultMessage: string }
> = {
    BAD_REQUEST: {
        statusCode: 400,
        code: "ERR_BAD_REQUEST",
        defaultMessage: "Bad request",
    },
    UNAUTHORIZED: {
        statusCode: 401,
        code: "ERR_UNAUTHORIZED",
        defaultMessage: "Unauthorized access",
    },
    FORBIDDEN: {
        statusCode: 403,
        code: "ERR_FORBIDDEN",
        defaultMessage: "Forbidden access",
    },
    NOT_FOUND: {
        statusCode: 404,
        code: "ERR_NOT_FOUND",
        defaultMessage: "Resource not found",
    },
    CONFLICT: {
        statusCode: 409,
        code: "ERR_CONFLICT",
        defaultMessage: "Conflict occurred",
    },
    UNPROCESSABLE_ENTITY: {
        statusCode: 422,
        code: "ERR_UNPROCESSABLE_ENTITY",
        defaultMessage: "Unprocessable entity",
    },
    INTERNAL_SERVER_ERROR: {
        statusCode: 500,
        code: "ERR_INTERNAL_SERVER_ERROR",
        defaultMessage: "Internal server error",
    },
};

interface HttpErrorOptions {
    type?: ErrorType;
    message?: string;
    isOperational?: boolean;
}

export default class HttpError extends Error implements FastifyError {
    name: string;
    statusCode: number;
    code: string;
    isOperational: boolean;

    constructor({
        type = "INTERNAL_SERVER_ERROR",
        message,
        isOperational = true,
    }: HttpErrorOptions = {}) {
        const details = errorDetails[type];
        super(message || details.defaultMessage);

        this.name = type;
        this.statusCode = details.statusCode;
        this.code = details.code;
        this.isOperational = isOperational;

        Error.captureStackTrace(this, this.constructor);
    }
}
