import { prisma } from "../../db"
import { Prisma } from "@prisma/client"
import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"
import { dbLogger } from "../../utils/logger"
import { validateId } from "./validateId.util"

export const updateStatus = async (
  id: number,
  status: "active" | "inactive" | "expired"
) => {
  validateId(id)

  try {
    return await prisma.promotion.update({
      where: { id },
      data: { status },
    })
  } catch (err: any) {
    dbLogger.error("Failed to update promotion status", { id, status, err })

    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2025") {
      throw new AppError(ERROR_CODES.DB_RECORD_NOT_FOUND)
    }

    throw new AppError(ERROR_CODES.DB_STATUS_UPDATE_FAILED)
  }
}
