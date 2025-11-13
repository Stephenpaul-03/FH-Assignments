import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import bodyParser from "body-parser";
import morgan from "morgan";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

// Load env 
dotenv.config();

// Prisma
const prisma = new PrismaClient();

// Express
const app = express();
const PORT = Number(process.env.PORT) || 4000;

// MIDDLEWARES
app.use(helmet());
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan("dev"));

// Health check
app.get("/", (req, res) => {
  res.json({
    status: "Server running",
    environment: process.env.NODE_ENV || "development",
    database: process.env.DATABASE_URL ? "connected" : "not connected",
  });
});

// ROUTES
import itemsRouter from "./routes/items";
import categoriesRouter from "./routes/categories";
import subcategoriesRouter from "./routes/subcategories";
import ingredientsRouter from "./routes/ingredients";
import addonsRouter from "./routes/addons";

app.use("/api/items", itemsRouter);
app.use("/api/categories", categoriesRouter);
app.use("/api/subcategories", subcategoriesRouter);
app.use("/api/ingredients", ingredientsRouter);
app.use("/api/addons", addonsRouter);

// 404 fallback
app.use((req, res) => {
  res.status(404).json({
    success: false,
    code: "ROUTE_NOT_FOUND",
    message: `The endpoint '${req.originalUrl}' does not exist.`,
    http: 404,
  });
});

// Global error handler
import { errorHandler } from "./errors/errorHandler";
app.use(errorHandler);

// DB connect
async function connectDB() {
  try {
    await prisma.$connect();
    console.log("✅Connected to database");
  } catch (err) {
    console.error("❌Database connection failed:", err);
    process.exit(1);
  }
}

// Start server
(async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`✅Server running at http://localhost:${PORT}`);
  });

  process.on("SIGINT", async () => {
    console.log("\n❌Shutting down...");
    await prisma.$disconnect();
    process.exit(0);
  });
})();
