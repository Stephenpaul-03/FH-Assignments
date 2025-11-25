import * as PromoRepo from "../../repositories"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { apiLogger } from "../../utils/logger"

export const getPromotion = async (id: number) => {
  try {
    const promo = await PromoRepo.getPromotionById(id)
    if (!promo) {
      throw new AppError(ERROR_CODES.PROMO_NOT_FOUND)
    }
    return promo
  } catch (err) {
    apiLogger.error("Service: getPromotion failed", { id, err })
    throw new AppError(ERROR_CODES.PROMO_FETCH_FAILED)
  }
}