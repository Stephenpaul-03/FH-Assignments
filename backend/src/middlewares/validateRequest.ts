import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";
import { AppError } from "../error/formatter";
import { ERROR_CODES } from "../error/codes";
import { apiLogger } from "../utils/logger";
import { prisma } from "../db/index";

export const validateRequest =
  (schema: ZodSchema<any>, options?: { promoUsage?: boolean }) =>
  async (req: Request, _res: Response, next: NextFunction) => {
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
      if (options?.promoUsage) {
        await incrementPromoUsage(req);
      }

      next();
    } catch (err: any) {
      apiLogger.warn("Validation failed", {
        path: req.originalUrl,
        method: req.method,
        error: err,
      });

      if (err instanceof ZodError) {
        return next(new AppError(ERROR_CODES.VALIDATION_FAILED));
      }

      return next(new AppError(ERROR_CODES.VALIDATION_MIDDLEWARE_CRASH));
    }
  };

async function incrementPromoUsage(req: Request) {
  const code = req.body.code?.trim();
  console.log("incrementPromoUsage CALLED with code =", req.body.code);

  if (!code) {
    apiLogger.warn("Promo usage update skipped: no code provided");
    return;
  }

  try {
    const promo = await prisma.promotion.findUnique({
      where: { code }
    });

    if (!promo) {
      apiLogger.warn(`Promo usage skipped: no promotion found for code '${code}'`);
      return;
    }

    await prisma.promotion.update({
      where: { id: promo.id },
      data: {
        usage_count: {
          increment: 1
        }
      }
    });

    apiLogger.info(`Promo ${code} usage +1 (id=${promo.id})`);
  } catch (err) {
    apiLogger.error("Failed to increment promo usage", {
      code,
      error: err
    });
  }
}
