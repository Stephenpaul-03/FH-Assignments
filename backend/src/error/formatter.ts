import { ERROR_INFO } from "./info"
import { ErrorCode } from "./codes"

export class AppError extends Error {
  code: ErrorCode
  status: number
  info: string

  constructor(code: ErrorCode) {
    const def = ERROR_INFO[code]

    super(def?.info ?? "Unexpected error")

    this.code = code
    this.status = def?.status ?? 500
    this.info = def?.info ?? "Unexpected error"
  }
}

export const formatErrorResponse = (err: AppError) => ({
  success: false,
  code: err.code,
  info: err.info,
  status: err.status
})
