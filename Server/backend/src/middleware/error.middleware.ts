import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError.js"; // Adjust path/casing to match your utils file

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // Default values for unhandled/unexpected errors
  let statusCode = 500;
  let message = "Internal Server Error";
  let isOperational = false;
  let code: string | undefined = "ANDAR FATA H(backend middleware)";

  // 1. Handle known operational errors thrown via AppError
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    isOperational = err.isOperational ?? true;
    code = err.code;
  }

  if (
    err instanceof SyntaxError &&
    (err as any).type === "entity.parse.failed"
  ) {
    statusCode = 400,
      message = "Invalid JSON payload",
      code = "INVALID_JSON",
      isOperational = true;
  }

  // 2. Optional: Handle specific database/JWT errors (e.g., Postgres unique constraint)
  if ((err as any).code === "23505") {
    statusCode = 409;
    message = "Resource already exists";
  }

  // Log unexpected programming errors for debugging
  if (!isOperational || process.env.NODE_ENV === "development") {
    console.error("andar fata hai:", err);
  }

  res.status(statusCode).json({
    success: false,
    code,
    message,
  });
};
