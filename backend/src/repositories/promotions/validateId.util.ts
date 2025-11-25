import { AppError } from "../../error/formatter"
import { ERROR_CODES } from "../../error/codes"

export const validateId = (id: number) => {
  if (!id || isNaN(id) || id <= 0) {
    throw new AppError(ERROR_CODES.DB_INVALID_ID)
  }
}
