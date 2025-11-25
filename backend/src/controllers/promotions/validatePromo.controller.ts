import { Request, Response, NextFunction } from "express"
import * as PromoService from "../../services"
import { apiLogger } from "../../utils/logger"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"

export const validatePromo = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { code, cart_total } = req.body

    apiLogger.info("Validating promo", { code, cart_total })

    const result = await PromoService.validatePromo(code, cart_total)

    return res.json({ success: true, data: result })
  } catch (err) {
    apiLogger.error("Failed to validate promo", { error: err })
    next(err instanceof AppError ? err : new AppError(ERROR_CODES.PROMO_VALIDATION_FAILED))
  }
}
