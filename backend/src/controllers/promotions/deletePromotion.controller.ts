import { Request, Response, NextFunction } from "express"
import * as PromoService from "../../services"
import { apiLogger } from "../../utils/logger"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"

export const deletePromotion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    if (isNaN(id)) {
      apiLogger.warn("Invalid ID in deletePromotion", { id: req.params.id })
      throw new AppError(ERROR_CODES.INVALID_ROUTE_PARAM)
    }

    apiLogger.info("Deleting promotion", { id })

    const result = await PromoService.deletePromotion(id)

    return res.json({
      success: true,
      message: "Promotion deleted successfully",
      data: result
    })
  } catch (err) {
    apiLogger.error("Failed to delete promotion", { error: err })
    next(err instanceof AppError ? err : new AppError(ERROR_CODES.PROMO_DELETE_FAILED))
  }
}
