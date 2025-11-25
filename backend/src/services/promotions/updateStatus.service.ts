import * as PromoRepo from "../../repositories"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { apiLogger } from "../../utils/logger"

export const updateStatus = async (id: number, status: "active" | "inactive" | "expired") => {
  try {
    const promo = await PromoRepo.getPromotionById(id)
    if (!promo) {
      throw new AppError(ERROR_CODES.PROMO_NOT_FOUND)
    }

    if (!["active", "inactive", "expired"].includes(status)) {
      throw new AppError(ERROR_CODES.INVALID_STATUS)
    }

    return await PromoRepo.updateStatus(id, status)
  } catch (err) {
    apiLogger.error("Service: updateStatus failed", { id, status, err })
    throw new AppError(ERROR_CODES.PROMO_STATUS_UPDATE_FAILED)
  }
}