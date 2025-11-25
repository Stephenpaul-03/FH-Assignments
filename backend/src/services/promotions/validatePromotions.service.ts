import * as PromoRepo from "../../repositories"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { apiLogger } from "../../utils/logger"

export const validatePromo = async (code: string, cartTotal: number) => {
  try {
    const promo = await PromoRepo.findValidPromoByCode(code)

    if (!promo) {
      throw new AppError(ERROR_CODES.PROMO_INVALID)
    }

    if (promo.min_order_value != null && cartTotal < Number(promo.min_order_value)) {
      apiLogger.warn("Promotion min order not met", {
        required: promo.min_order_value,
        cartTotal
      })
      throw new AppError(ERROR_CODES.PROMO_MIN_ORDER_NOT_MET)
    }

    if (promo.usage_limit && promo.usage_count >= promo.usage_limit) {
      throw new AppError(ERROR_CODES.PROMO_USAGE_LIMIT_REACHED)
    }

    let discount = 0

    if (promo.type === "percentage") {
      discount = (cartTotal * Number(promo.value)) / 100
    } else if (promo.type === "fixed") {
      discount = Number(promo.value)
    }

    const finalAmount = Math.max(cartTotal - discount, 0)

    return {
      valid: true,
      discount,
      finalAmount,
      promo,
    }
  } catch (err) {
    apiLogger.error("Service: validatePromo failed", { code, cartTotal, err })
    throw new AppError(ERROR_CODES.PROMO_VALIDATION_FAILED)
  }
}
