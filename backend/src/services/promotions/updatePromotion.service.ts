import * as PromoRepo from "../../repositories"
import { UpdatePromotionInput } from "../../utils/types"

import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { apiLogger } from "../../utils/logger"

export const updatePromotion = async (id: number, data: UpdatePromotionInput) => {
  try {
    const promo = await PromoRepo.getPromotionById(id)
    if (!promo) {
      throw new AppError(ERROR_CODES.PROMO_NOT_FOUND)
    }

    return await PromoRepo.updatePromotion(id, data)
  } catch (err) {
    apiLogger.error("Service: updatePromotion failed", { id, err })
    throw new AppError(ERROR_CODES.PROMO_UPDATE_FAILED)
  }
}