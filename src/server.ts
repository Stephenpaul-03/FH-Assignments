import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import bodyParser from "body-parser";
import morgan from "morgan";
import dotenv from "dotenv";
import path from "path";
import { PrismaClient } from "@prisma/client";

// Initialize environment variables
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

// Initialize Prisma
const prisma = new PrismaClient();

// Initialize Express
const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

// -------------------- MIDDLEWARES --------------------
app.use(helmet()); // basic security headers
app.use(cors()); // enable CORS
app.use(bodyParser.json()); // parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // parse form bodies
app.use(morgan("dev")); // request logger

// health check route
app.get("/", (req: Request, res: Response) => {
  res.json({
    status: "✅ Server running",
    environment: process.env.NODE_ENV || "development",
    database: process.env.DATABASE_URL ? "connected" : "not connected",
  });
});

// -------------------- ROUTE REGISTRATION --------------------
// We'll add these route files one by one next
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

// -------------------- ERROR HANDLING --------------------

// 404 fallback
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: "Not Found",
    message: `The requested endpoint '${req.originalUrl}' does not exist.`,
  });
});

// Global error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("❌ Server Error:", err);

  const status = err.statusCode || 500;
  const message = err.message || "Internal server error";

  res.status(status).json({
    error: message,
    stack:
      process.env.NODE_ENV === "development" ? err.stack || "no stack trace" : undefined,
  });
});

// -------------------- DATABASE CONNECTION --------------------
async function connectDB() {
  try {
    await prisma.$connect();
    console.log("🟢 Connected to database");
  } catch (err) {
    console.error("🔴 Database connection failed:", err);
    process.exit(1);
  }
}

// -------------------- START SERVER --------------------
(async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });

  // handle graceful shutdown
  process.on("SIGINT", async () => {
    console.log("\n🛑 Shutting down server...");
    await prisma.$disconnect();
    process.exit(0);
  });
})();
