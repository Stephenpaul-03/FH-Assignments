import * as PromoRepo from "../../repositories"
import { CreatePromotionInput, UpdatePromotionInput } from "../../utils/types"

import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { apiLogger } from "../../utils/logger"

export const createPromotion = async (data: CreatePromotionInput) => {
  try {
    const existing = await PromoRepo.findValidPromoByCode(data.code)
    if (existing) {
      throw new AppError(ERROR_CODES.PROMO_CODE_EXISTS)
    }

    return await PromoRepo.createPromotion(data)
  } catch (err) {
    apiLogger.error("Service: createPromotion failed", { err })
    throw new AppError(ERROR_CODES.PROMO_CREATE_FAILED)
  }
}