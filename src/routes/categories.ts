import express, { Request, Response, NextFunction } from "express";
import {
  addCategory,
  getCategories,
  updateCategoryName,
  deleteCategory,
} from "../db/categories.services";
import { getItemsByCategory, updateItemCategory } from "../db/item.services";
import { apiLogger } from "../utils/logger";
import {
  createCategorySchema,
  updateCategorySchema,
  deleteCategoryParamsSchema,
  deleteCategoryQuerySchema,
} from "../zod/api/api.category.schema";

const router = express.Router();

/**
 * GET /api/categories
 */
router.get("/", async (req: Request, res: Response) => {
  try {
    const categories = await getCategories();
    apiLogger.info(`Fetched ${categories.length} categories`);
    res.status(200).json({ success: true, data: categories });
  } catch (err) {
    apiLogger.error("Error fetching categories:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to fetch categories",
      details: (err as Error).message,
    });
  }
});

/**
 * POST /api/categories
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const parsed = createCategorySchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid category data",
        details: parsed.error.flatten(),
      });
    }

    const { name } = parsed.data;

    await addCategory(name);
    apiLogger.info(`Category "${name}" created successfully`);

    res.status(201).json({
      success: true,
      message: `Category "${name}" created successfully`,
    });
  } catch (err) {
    apiLogger.error("Error creating category:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to create category",
      details: (err as Error).message,
    });
  }
});

/**
 * PUT /api/categories
 */
router.put("/", async (req: Request, res: Response) => {
  try {
    const parsed = updateCategorySchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid category rename data",
        details: parsed.error.flatten(),
      });
    }

    const { oldName, newName } = parsed.data;

    const success = await updateCategoryName(oldName, newName);

    if (!success) {
      apiLogger.warn(`Category "${oldName}" not found for rename`);
      return res.status(404).json({
        success: false,
        error: "Category not found",
      });
    }

    apiLogger.info(`Category renamed from "${oldName}" to "${newName}"`);

    res.status(200).json({
      success: true,
      message: `Category renamed from "${oldName}" to "${newName}" successfully`,
    });
  } catch (err) {
    apiLogger.error("Error updating category:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to update category",
      details: (err as Error).message,
    });
  }
});

/**
 * DELETE /api/categories/:name
 * Supports: cascade, move
 */
router.delete("/:name", async (req: Request, res: Response) => {
  try {
    const paramsParsed = deleteCategoryParamsSchema.safeParse(req.params);
    const queryParsed = deleteCategoryQuerySchema.safeParse(req.query);

    if (!paramsParsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid category name",
        details: paramsParsed.error.flatten(),
      });
    }

    if (!queryParsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid query parameters",
        details: queryParsed.error.flatten(),
      });
    }

    const { name } = paramsParsed.data;
    const { action, targetCategory } = queryParsed.data;

    const itemsInCategory = await getItemsByCategory(name);

    // Move items to another category
    if (action === "move") {
      if (!targetCategory) {
        return res.status(400).json({
          success: false,
          error: "targetCategory is required for move action",
        });
      }

      for (const item of itemsInCategory) {
        await updateItemCategory(item.id, targetCategory);
      }

      await deleteCategory(name);

      apiLogger.info(
        `Moved ${itemsInCategory.length} items from "${name}" to "${targetCategory}" and deleted category`
      );

      return res.status(200).json({
        success: true,
        message: `Moved ${itemsInCategory.length} items to "${targetCategory}" and deleted "${name}"`,
      });
    }

    // Cascade delete
    if (action === "cascade") {
      await deleteCategory(name, true);

      apiLogger.info(
        `Category "${name}" and all related items/subcategories deleted (cascade)`
      );

      return res.status(200).json({
        success: true,
        message: `Category "${name}" and all related data deleted (cascade)`,
      });
    }

    // Default deletion
    const success = await deleteCategory(name);

    if (!success) {
      apiLogger.warn(`Attempted to delete non-existent category "${name}"`);
      return res.status(404).json({
        success: false,
        error: "Category not found",
      });
    }

    apiLogger.info(`Category "${name}" deleted successfully`);

    res.status(200).json({
      success: true,
      message: `Category "${name}" deleted successfully`,
    });
  } catch (err) {
    apiLogger.error("Error deleting category:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to delete category",
      details: (err as Error).message,
    });
  }
});

/**
 * Global error handler
 */
router.use((err: any, req: Request, res: Response, next: NextFunction) => {
  apiLogger.error("Unhandled error in /api/categories:", { error: err });
  res.status(500).json({
    success: false,
    error: "Internal server error in category route",
    details: (err as Error).message,
  });
});

export default router;
