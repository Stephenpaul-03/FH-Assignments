import winston from "winston";
import path from "path";
import fs from "fs";

const logDir = path.resolve("logs");
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);

// Helper: builds a consistent log format
const logFormat = winston.format.combine(
  winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  winston.format.printf(({ timestamp, level, message, ...meta }) => {
    const metaStr = Object.keys(meta).length ? JSON.stringify(meta) : "";
    return `${timestamp} [${level.toUpperCase()}]: ${message} ${metaStr}`;
  })
);

// Helper: create any logger
const createLogger = (
  filename: string,
  { silentConsole = false }: { silentConsole?: boolean } = {}
) => {
  const transports: winston.transport[] = [
    // File logs
    new winston.transports.File({
      filename: path.join(logDir, filename),
      maxsize: 5 * 1024 * 1024, // 5 MB rotation
      tailable: true,
    }),
    // Error-specific log file
    new winston.transports.File({
      filename: path.join(logDir, "error.log"),
      level: "error",
      maxsize: 5 * 1024 * 1024,
      tailable: true,
    }),
  ];

  // Only add console transport if not silenced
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

// CLI logger → no console output
export const cliLogger = createLogger("cli.log", { silentConsole: true });

// DB logger → logs to file only (silent)
export const dbLogger = createLogger("db.log", { silentConsole: true });

// API logger → still logs to console + file (good for dev)
export const apiLogger = createLogger("api.log");

// App logger → general-purpose console + file logger
export const appLogger = createLogger("app.log");
