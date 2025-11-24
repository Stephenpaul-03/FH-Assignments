const ERROR_CODES = {
  //PlaceHolder
  UNKNOWN_ERROR: "UNKNOWN",
} as const;

export type ErrorCode = keyof typeof ERROR_CODES;
