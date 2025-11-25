import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export const validateRequest =
  (schema: ZodSchema<any>) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse({
        body: req.body,
        params: req.params,
        query: req.query,
      });

      if (parsed.body !== undefined) {
        req.body = parsed.body;
      }

      if (parsed.params !== undefined) {
        req.params = parsed.params;
      }

      if (parsed.query !== undefined) {
        const currentQuery = req.query as Record<string, unknown>;
        Object.keys(currentQuery).forEach((key) => delete currentQuery[key]);
        Object.assign(currentQuery, parsed.query);
      }

      next();
    } catch (err: any) {
      console.error("VALIDATION ERROR:", err);

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: err.errors ?? err.message,
      });
    }
  };
