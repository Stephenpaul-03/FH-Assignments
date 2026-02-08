import { Request, Response, NextFunction } from "express"
import * as PromoService from "../../services"
import { apiLogger } from "../../utils/logger"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"

export const updatePromotion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    if (isNaN(id)) {
      apiLogger.warn("Invalid ID in updatePromotion", { id: req.params.id })
      throw new AppError(ERROR_CODES.INVALID_ROUTE_PARAM)
    }

    apiLogger.info("Updating promotion", { id, body: req.body })

    const result = await PromoService.updatePromotion(id, req.body)

    return res.json({
      success: true,
      message: "Promotion updated successfully",
      data: result
    })
  } catch (err) {
    apiLogger.error("Failed to update promotion", { error: err })
    next(err instanceof AppError ? err : new AppError(ERROR_CODES.PROMO_UPDATE_FAILED))
  }
}
