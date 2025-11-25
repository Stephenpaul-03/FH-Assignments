import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";
import { AppError } from "../error/formatter";
import { ERROR_CODES } from "../error/codes";
import { apiLogger } from "../utils/logger";

export const validateRequest =
  (schema: ZodSchema<any>) =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      apiLogger.debug("Validating request", {
        path: req.originalUrl,
        method: req.method,
        body: req.body,
        params: req.params,
        query: req.query,
      });

      const parsed = schema.parse({
        body: req.body,
        params: req.params,
        query: req.query,
      });

      if (parsed.body) req.body = parsed.body;
      if (parsed.params) req.params = parsed.params;

      if (parsed.query) {
        const q = req.query as Record<string, unknown>;
        Object.keys(q).forEach((k) => delete q[k]);
        Object.assign(q, parsed.query);
      }

      next();
    } catch (err: any) {
      apiLogger.warn("Validation failed", {
        path: req.originalUrl,
        method: req.method,
        error: err,
      });

      if (err instanceof ZodError) {
        return next(
          new AppError(ERROR_CODES.VALIDATION_FAILED)
        );
      }

      return next(
        new AppError(ERROR_CODES.VALIDATION_MIDDLEWARE_CRASH)
      );
    }
  };
