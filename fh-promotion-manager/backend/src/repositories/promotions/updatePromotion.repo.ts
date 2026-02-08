import { prisma } from "../../db"
import { UpdatePromotionInput } from "../../utils/types"
import { Prisma } from "@prisma/client"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { dbLogger } from "../../utils/logger"
import { validateId } from "./validateId.util"

export const updatePromotion = async (id: number, data: UpdatePromotionInput) => {
  validateId(id)

  try {
    return await prisma.promotion.update({
      where: { id },
      data,
    })
  } catch (err: any) {
    dbLogger.error("Failed to update promotion", { id, data, err })

    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      throw new AppError(ERROR_CODES.DB_RECORD_NOT_FOUND)
    }

    throw new AppError(ERROR_CODES.DB_UPDATE_FAILED)
  }
}
