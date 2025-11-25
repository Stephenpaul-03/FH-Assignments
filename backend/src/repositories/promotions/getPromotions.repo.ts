import { prisma } from "../../db"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { dbLogger } from "../../utils/logger"

export const getPromotions = async () => {
  try {
    return await prisma.promotion.findMany({
      orderBy: { created_at: "desc" },
    })
  } catch (err) {
    dbLogger.error("Failed to list promotions", { err })
    throw new AppError(ERROR_CODES.DB_LIST_FAILED)
  }
}
