import { ErrorCode } from "./codes";

type ErrorInfo = {
  message: string;
  http: number;
};

const INTERNAL = 500;
const BAD_REQUEST = 400;
const NOT_FOUND = 404;
const CONFLICT = 409;

export const ERROR_INFO: Record<ErrorCode, ErrorInfo> = {
  //PlaceHolder
  UNKNOWN_ERROR: {
  message: "An unknown error occurred",
  http: 500
},
};
