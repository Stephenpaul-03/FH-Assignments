import { Request, Response, NextFunction } from "express"
import { apiLogger } from "../utils/logger"
import { AppError } from "./formatter"

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  const appErr = err instanceof AppError
    ? err
    : new AppError("INTERNAL_SERVER_ERROR")

  apiLogger.error("API ERROR", {
    code: appErr.code,
    info: appErr.info,
    status: appErr.status,
    method: req.method,
    path: req.originalUrl
  })

  return res.status(appErr.status).json({
    success: false,
    code: appErr.code,
    info: appErr.info,
    status: appErr.status
  })
}
