import { Request, Response, NextFunction } from "express"
import * as PromoService from "../../services"
import { apiLogger } from "../../utils/logger"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"

export const getPromotions = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    apiLogger.debug("Fetching all promotions")

    const result = await PromoService.getPromotions()
    return res.json({ success: true, data: result })
  } catch (err) {
    apiLogger.error("Failed to list promotions", { error: err })
    next(err instanceof AppError ? err : new AppError(ERROR_CODES.PROMO_LIST_FAILED))
  }
}
