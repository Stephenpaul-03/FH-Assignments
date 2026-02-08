import { ERROR_CODES } from "./codes"

export const ERROR_INFO: Record<string, { info: string; status: number }> = {
  // Promotion logic
  [ERROR_CODES.PROMO_CODE_EXISTS]: {
    info: "A promotion with this code already exists.",
    status: 400,
  },
  [ERROR_CODES.PROMO_CREATE_FAILED]: {
    info: "Failed to create promotion.",
    status: 500,
  },
  [ERROR_CODES.PROMO_LIST_FAILED]: {
    info: "Failed to retrieve promotions list.",
    status: 500,
  },
  [ERROR_CODES.PROMO_NOT_FOUND]: {
    info: "The promotion you requested does not exist.",
    status: 404,
  },
  [ERROR_CODES.PROMO_FETCH_FAILED]: {
    info: "Could not fetch promotion.",
    status: 500,
  },
  [ERROR_CODES.PROMO_UPDATE_FAILED]: {
    info: "Failed to update the promotion.",
    status: 500,
  },
  [ERROR_CODES.PROMO_DELETE_FAILED]: {
    info: "Failed to delete the promotion.",
    status: 500,
  },
  [ERROR_CODES.INVALID_STATUS]: {
    info: "Invalid status value provided.",
    status: 400,
  },
  [ERROR_CODES.PROMO_STATUS_UPDATE_FAILED]: {
    info: "Failed to update promotion status.",
    status: 500,
  },
  [ERROR_CODES.PROMO_INVALID]: {
    info: "Promo code is invalid.",
    status: 400,
  },
  [ERROR_CODES.PROMO_NOT_ACTIVE]: {
    info: "Promo is not active.",
    status: 400,
  },
  [ERROR_CODES.PROMO_EXPIRED]: {
    info: "Promo has expired.",
    status: 400,
  },
  [ERROR_CODES.PROMO_MIN_ORDER_NOT_MET]: {
    info: "Minimum order requirement is not met.",
    status: 400,
  },
  [ERROR_CODES.PROMO_USAGE_LIMIT_REACHED]: {
    info: "Promo usage limit has been reached.",
    status: 400,
  },
  [ERROR_CODES.PROMO_VALIDATION_FAILED]: {
    info: "Failed to validate promo code.",
    status: 400,
  },

  // Validation
  [ERROR_CODES.VALIDATION_FAILED]: {
    info: "Request validation failed.",
    status: 400,
  },
  [ERROR_CODES.VALIDATION_INVALID_TYPE]: {
    info: "A value has an invalid type.",
    status: 400,
  },
  [ERROR_CODES.VALIDATION_MISSING_FIELD]: {
    info: "A required field is missing.",
    status: 400,
  },
  [ERROR_CODES.VALIDATION_INVALID_ENUM]: {
    info: "Invalid enum value supplied.",
    status: 400,
  },
  [ERROR_CODES.VALIDATION_INVALID_DATE]: {
    info: "Invalid date format provided.",
    status: 400,
  },
  [ERROR_CODES.VALIDATION_INVALID_FORMAT]: {
    info: "Invalid data format.",
    status: 400,
  },
  [ERROR_CODES.VALIDATION_TOO_SMALL]: {
    info: "A numeric value is too small.",
    status: 400,
  },
  [ERROR_CODES.VALIDATION_TOO_BIG]: {// errors/codes.ts
    info: "A numeric value is too large.",
    status: 400,
  },
  [ERROR_CODES.VALIDATION_UNION_ERROR]: {
    info: "Value did not match expected types.",
    status: 400,
  },
  [ERROR_CODES.VALIDATION_CUSTOM]: {
    info: "Custom validation failed.",
    status: 400,
  },
  [ERROR_CODES.VALIDATION_QUERY_ASSIGN_FAILED]: {
    info: "Failed to process validated query parameters.",
    status: 500,
  },
  [ERROR_CODES.VALIDATION_PARAM_ASSIGN_FAILED]: {
    info: "Failed to assign validated route params.",
    status: 500,
  },
  [ERROR_CODES.VALIDATION_INTERNAL_ERROR]: {
    info: "Validation system crashed internally.",
    status: 500,
  },

  [ERROR_CODES.INVALID_JSON_BODY]: {
    info: "Invalid JSON body in request.",
    status: 400,
  },
  [ERROR_CODES.INVALID_ROUTE_PARAM]: {
    info: "Invalid route parameter.",
    status: 400,
  },

  // DB errors
  [ERROR_CODES.DB_UNIQUE_CONSTRAINT]: {
    info: "Database unique constraint was violated.",
    status: 400,
  },
  [ERROR_CODES.DB_VALIDATION_FAILED]: {
    info: "Database validation error occurred.",
    status: 400,
  },
  [ERROR_CODES.DB_CREATE_FAILED]: {
    info: "Failed to create database record.",
    status: 500,
  },
  [ERROR_CODES.DB_LIST_FAILED]: {
    info: "Could not retrieve records from database.",
    status: 500,
  },
  [ERROR_CODES.DB_QUERY_FAILED]: {
    info: "Database query failed.",
    status: 500,
  },
  [ERROR_CODES.DB_INVALID_ID]: {
    info: "Invalid ID supplied to database operation.",
    status: 400,
  },
  [ERROR_CODES.DB_FETCH_FAILED]: {
    info: "Failed to fetch database record.",
    status: 500,
  },
  [ERROR_CODES.DB_RECORD_NOT_FOUND]: {
    info: "Database record not found.",
    status: 404,
  },
  [ERROR_CODES.DB_UPDATE_FAILED]: {
    info: "Failed to update database record.",
    status: 500,
  },
  [ERROR_CODES.DB_STATUS_UPDATE_FAILED]: {
    info: "Failed to update record status in database.",
    status: 500,
  },
  [ERROR_CODES.DB_DELETE_FAILED]: {
    info: "Failed to delete record from database.",
    status: 500,
  },

  // Router / controller
  [ERROR_CODES.ROUTE_NOT_FOUND]: {
    info: "Route does not exist.",
    status: 404,
  },
  [ERROR_CODES.CONTROLLER_NOT_FOUND]: {
    info: "Route controller missing.",
    status: 500,
  },
  [ERROR_CODES.VALIDATION_MIDDLEWARE_CRASH]: {
    info: "Validation middleware crashed.",
    status: 500,
  },
  [ERROR_CODES.ROUTE_HANDLER_CRASH]: {
    info: "Route handler crashed.",
    status: 500,
  },
  [ERROR_CODES.UNMATCHED_ROUTE_PATTERN]: {
    info: "Request did not match any route.",
    status: 404,
  },

  // Health
  [ERROR_CODES.DB_HEALTHCHECK_FAILED]: {
    info: "Database health check failed.",
    status: 500,
  },
  [ERROR_CODES.DB_CONNECTION_FAILED_ON_BOOT]: {
    info: "Database failed to connect during startup.",
    status: 500,
  },
  [ERROR_CODES.DB_DISCONNECT_FAILED_DURING_SHUTDOWN]: {
    info: "Database disconnect failed on shutdown.",
    status: 500,
  },
  [ERROR_CODES.SERVER_SHUTDOWN_SIGNAL]: {
    info: "Server shutting down.",
    status: 200,
  },
  [ERROR_CODES.SERVER_BOOT_FAILURE]: {
    info: "Server failed to boot.",
    status: 500,
  },

  // Logger
  [ERROR_CODES.LOGGER_INIT_FAILED]: {
    info: "Logger failed to initialize.",
    status: 500,
  },

  // General
  [ERROR_CODES.INTERNAL_SERVER_ERROR]: {
    info: "Unexpected server error.",
    status: 500,
  },
  [ERROR_CODES.BAD_REQUEST]: {
    info: "Bad request.",
    status: 400,
  },
  [ERROR_CODES.UNAUTHORIZED]: {
    info: "Unauthorized access.",
    status: 401,
  },
  [ERROR_CODES.FORBIDDEN]: {
    info: "Forbidden.",
    status: 403,
  },
}
