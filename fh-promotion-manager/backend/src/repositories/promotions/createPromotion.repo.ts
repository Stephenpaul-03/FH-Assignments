import { prisma } from "../../db"
import { CreatePromotionInput } from "../../utils/types"
import { Prisma } from "@prisma/client"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { dbLogger } from "../../utils/logger"

export const createPromotion = async (data: CreatePromotionInput) => {
  try {
    return await prisma.promotion.create({ data })
  } catch (err: any) {
    dbLogger.error("Failed to create promotion", { err, data })

    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      throw new AppError(ERROR_CODES.DB_UNIQUE_CONSTRAINT)
    }

    throw new AppError(ERROR_CODES.DB_CREATE_FAILED)
  }
}
