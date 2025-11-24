import { Request, Response, NextFunction } from "express";
import { AppError } from "./formatter";
import { apiLogger } from "../utils/logger";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  
  const error = err instanceof AppError ? err : new AppError("UNKNOWN_ERROR", err);

  const { code, message, http, details } = error;

  apiLogger.error("API ERROR", {
    code,
    message,
    http,
    path: req.path,
    method: req.method,
    details,
  });

  res.status(http).json({
    success: false,
    code,
    message,
    http,
    details,
  });
}
