import { Request, Response, NextFunction } from "express"
import * as PromoService from "../../services"
import { apiLogger } from "../../utils/logger"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"

export const updateStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    const status = req.body.status

    if (isNaN(id)) {
      apiLogger.warn("Invalid ID in updateStatus", { id: req.params.id })
      throw new AppError(ERROR_CODES.INVALID_ROUTE_PARAM)
    }

    apiLogger.info("Updating promotion status", { id, status })

    const result = await PromoService.updateStatus(id, status)

    return res.json({
      success: true,
      message: "Promotion status updated",
      data: result
    })
  } catch (err) {
    apiLogger.error("Failed to update promotion status", { error: err })
    next(err instanceof AppError ? err : new AppError(ERROR_CODES.PROMO_STATUS_UPDATE_FAILED))
  }
}
