import { prisma } from "../../db"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { dbLogger } from "../../utils/logger"

export const findValidPromoByCode = async (code: string) => {
  try {
    return await prisma.promotion.findFirst({
      where: {
        code,
        status: "active",
        deleted_at: null,
        start_datetime: { lte: new Date() },
        end_datetime: { gte: new Date() },
      },
    })
  } catch (err) {
    dbLogger.error("Promo lookup failed", { code, err })
    throw new AppError(ERROR_CODES.DB_QUERY_FAILED)
  }
}
