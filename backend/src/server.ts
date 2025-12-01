import express from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import dotenv from "dotenv"

import { prisma } from "./db"
import routes from "./routes"

import { errorHandler } from "./error/handler"
import { AppError } from "./error/formatter"
import { ERROR_CODES } from "./error/codes"
import { autoExpireMiddleware } from "./middlewares/expireCheck";
import { appLogger, dbLogger } from "./utils/logger"

dotenv.config()

const app = express()
const PORT = Number(process.env.PORT) || 4000

app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan("dev"))
app.use(autoExpireMiddleware);
app.get("/", (_req, res) => {
  res.json({
    status: "ok",
    service: "Promotion Manager API",
    environment: process.env.NODE_ENV ?? "development"
  })
})

app.get("/api/health/db", async (_req, res, next) => {
  try {
    await prisma.$queryRaw`SELECT 1`

    return res.json({
      status: "ok",
      database: "connected"
    })
  } catch (err) {
    dbLogger.error("Health check DB query failed", { err })
    next(new AppError(ERROR_CODES.DB_HEALTHCHECK_FAILED))
  }
})

app.use("/api", routes)

app.use((_req, _res, next) => {
  next(new AppError(ERROR_CODES.ROUTE_NOT_FOUND))
})

app.use(errorHandler)


async function connectDB() {
  try {
    await prisma.$connect()
    dbLogger.info("Connected to database")
  } catch (err) {
    dbLogger.error("Database connection failed", { err })
    throw new AppError(ERROR_CODES.DB_CONNECTION_FAILED_ON_BOOT)
  }
}


;(async () => {
  try {
    await connectDB()

    app.listen(PORT, () => {
      appLogger.info(`Server running at http://localhost:${PORT}`)
    })

    process.on("SIGINT", async () => {
      try {
        appLogger.warn("Received shutdown signal")
        await prisma.$disconnect()
        process.exit(0)
      } catch (err) {
        dbLogger.error("Failed to disconnect DB during shutdown", { err })
        throw new AppError(ERROR_CODES.DB_DISCONNECT_FAILED_DURING_SHUTDOWN)
      }
    })
  } catch (err) {
    appLogger.error("Server failed to boot", { err })
    throw new AppError(ERROR_CODES.SERVER_BOOT_FAILURE)
  }
})()
