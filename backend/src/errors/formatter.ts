import { ErrorCode } from "./codes";
import { ERROR_INFO } from "./info";

export class AppError extends Error {
  code: ErrorCode;
  http: number;
  details?: any;

  constructor(code: ErrorCode, details?: any) {
    const info = ERROR_INFO[code];
    const msg = info.message;
    super(msg);
    this.code = code;
    this.http = info.http;
    this.details = details;
    Object.setPrototypeOf(this, AppError.prototype);
  }

  toJSON() {
    return {
      success: false,
      code: this.code,
      message: this.message,
      http: this.http,
      details: this.details ?? null
    };
  }
}
