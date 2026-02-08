import * as PromoRepo from "../../repositories"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { apiLogger } from "../../utils/logger"

export const getPromotions = async () => {
  try {
    return await PromoRepo.getPromotions()
  } catch (err) {
    apiLogger.error("Service: getPromotions failed", { err })
    throw new AppError(ERROR_CODES.PROMO_LIST_FAILED)
  }
}