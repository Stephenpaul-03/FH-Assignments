import winston from "winston";
import path from "path";
import fs from "fs";

const logDir = path.resolve("logs");
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);

const fileFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.json() 
);

const consoleFormat = winston.format.combine(
  winston.format.colorize({ all: true }),
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.printf(({ timestamp, level, message, ...meta }) => {
    return `${timestamp} [${level}]: ${message}`;
  })
);

const createLogger = (
  filename: string,
  { silentConsole = false }: { silentConsole?: boolean } = {}
) => {
  const transports: winston.transport[] = [
    new winston.transports.File({
      filename: path.join(logDir, filename),
      maxsize: 5 * 1024 * 1024,
      tailable: true,
      format: fileFormat,
    }),

    new winston.transports.File({
      filename: path.join(logDir, "error.log"),
      level: "error",
      maxsize: 5 * 1024 * 1024,
      tailable: true,
      format: fileFormat,
    }),
  ];

  if (!silentConsole) {
    transports.push(
      new winston.transports.Console({
        format: consoleFormat,
      })
    );
  }

  return winston.createLogger({
    level: process.env.NODE_ENV === "production" ? "info" : "debug",
    transports,
  });
};

export const dbLogger = createLogger("db.log", { silentConsole: true });
export const apiLogger = createLogger("api.log");
export const appLogger = createLogger("app.log");
