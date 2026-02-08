import { Request, Response, NextFunction } from "express"
import * as PromoService from "../../services"
import { apiLogger } from "../../utils/logger"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"

export const getPromotion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    if (isNaN(id)) {
      apiLogger.warn("Invalid ID in getPromotion", { id: req.params.id })
      throw new AppError(ERROR_CODES.INVALID_ROUTE_PARAM)
    }

    apiLogger.debug("Fetching promotion", { id })

    const result = await PromoService.getPromotion(id)

    return res.json({ success: true, data: result })
  } catch (err) {
    apiLogger.error("Failed to fetch promotion", { error: err })
    next(err instanceof AppError ? err : new AppError(ERROR_CODES.PROMO_FETCH_FAILED))
  }
}
