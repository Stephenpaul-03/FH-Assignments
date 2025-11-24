import express from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import dotenv from "dotenv"

import { prisma } from "./db"
import routes from "./routes"
import { errorHandler } from "./errors/handler"
import { appLogger } from "./utils/logger"

dotenv.config()

const app = express()
const PORT = Number(process.env.PORT) || 4000

app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan("dev"))

app.get("/", (_req, res) => {
  res.json({
    status: "ok",
    service: "Promotion Manager API",
    environment: process.env.NODE_ENV ?? "development",
  })
})

app.get("/api/health/db", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    return res.json({
      status: "ok",
      database: "connected"
    })
  } catch (err) {
    return res.status(500).json({
      status: "error",
      database: "unreachable",
      error: err instanceof Error ? err.message : err,
    })
  }
})

app.use("/api", routes)

app.use((_req, res) => {
  res.status(404).json({
    success: false,
    code: "ROUTE_NOT_FOUND",
    message: "The requested endpoint does not exist",
    http: 404,
  })
})

app.use(errorHandler)

async function connectDB() {
  try {
    await prisma.$connect()
    appLogger.info("Connected to database")
  } catch (err) {
    appLogger.error("Database connection failed", err)
    process.exit(1)
  }
}

;(async () => {
  await connectDB()

  app.listen(PORT, () => {
    appLogger.info(`Server running at http://localhost:${PORT}`)
  })

  process.on("SIGINT", async () => {
    appLogger.warn("Shutting down...")
    await prisma.$disconnect()
    process.exit(0)
  })
})()
