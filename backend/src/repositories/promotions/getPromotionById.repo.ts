import { prisma } from "../../db"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { dbLogger } from "../../utils/logger"
import { validateId } from "./validateId.util"

export const getPromotionById = async (id: number) => {
  validateId(id)

  try {
    return await prisma.promotion.findUnique({ where: { id } })
  } catch (err) {
    dbLogger.error("Failed to fetch promotion", { id, err })
    throw new AppError(ERROR_CODES.DB_FETCH_FAILED)
  }
}
