import { Request, Response, NextFunction } from "express"

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  console.error("ERROR:", err)

  const status = err.status || 500

  res.status(status).json({
    success: false,
    error: err.message || "Internal server error",
    status,
    path: req.originalUrl,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined
  })
}
