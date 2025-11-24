import winston from "winston";
import path from "path";
import fs from "fs";

const logDir = path.resolve("logs");
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);

const logFormat = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.printf(({ timestamp, level, message, ...meta }) => {
    const metaStr = Object.keys(meta).length ? JSON.stringify(meta) : "";
    return `${timestamp} [${level.toUpperCase()}]: ${message} ${metaStr}`;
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
    }),
    new winston.transports.File({
      filename: path.join(logDir, "error.log"),
      level: "error",
      maxsize: 5 * 1024 * 1024,
      tailable: true,
    }),
  ];

  if (!silentConsole) {
    transports.push(
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.colorize(),
          winston.format.simple()
        ),
      })
    );
  }

  return winston.createLogger({
    level: process.env.NODE_ENV === "production" ? "info" : "debug",
    format: logFormat,
    transports,
  });
};

// -----------------------------
// Individual loggers
// -----------------------------

// DB logger → logs to file only (silent)
export const dbLogger = createLogger("db.log");

// API logger → logs to console + file
export const apiLogger = createLogger("api.log");

// App logger → general-purpose file + console logger
export const appLogger = createLogger("app.log");
