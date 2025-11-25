import { Request, Response, NextFunction } from "express"
import * as PromoService from "../../services"
import { apiLogger } from "../../utils/logger"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"

export const createPromotion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    apiLogger.info("Creating promotion", { body: req.body })

    const result = await PromoService.createPromotion(req.body)

    return res.status(201).json({
      success: true,
      message: "Promotion created successfully",
      data: result
    })
  } catch (err) {
    apiLogger.error("Failed to create promotion", { error: err })

    next(err instanceof AppError ? err : new AppError(ERROR_CODES.PROMO_CREATE_FAILED))
  }
}
