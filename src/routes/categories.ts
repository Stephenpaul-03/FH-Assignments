import express, { Request, Response, NextFunction } from "express";
import {
  addCategory,
  getCategories,
  updateCategoryName,
  deleteCategory,
} from "../db/categories.services";
import {
  getItemsByCategory,
  updateItemCategory,
} from "../db/item.services";
import { apiLogger } from "../utils/logger";
const router = express.Router();

/**
 * GET /api/categories
 * Fetch all categories and their subcategories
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
 * Create a new category
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res
        .status(400)
        .json({ success: false, error: "Category name is required" });
    }

    await addCategory(name.trim());
    apiLogger.info(`Category "${name.trim()}" created successfully`);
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
 * Rename an existing category
 */
router.put("/", async (req: Request, res: Response) => {
  try {
    const { oldName, newName } = req.body;

    if (
      !oldName ||
      !newName ||
      typeof oldName !== "string" ||
      typeof newName !== "string"
    ) {
      return res.status(400).json({
        success: false,
        error: "Both oldName and newName must be provided as strings",
      });
    }

    const success = await updateCategoryName(oldName.trim(), newName.trim());
    if (!success) {
      apiLogger.warn(`Category "${oldName}" not found for rename`);
      return res
        .status(404)
        .json({ success: false, error: "Category not found" });
    }

    apiLogger.info(
      `Category renamed from "${oldName.trim()}" to "${newName.trim()}"`
    );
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
 * Delete a category (supports cascade or move)
 */
router.delete("/:name", async (req: Request, res: Response) => {
  try {
    const categoryName = req.params.name;
    const { action, targetCategory } = req.query;

    if (
      !categoryName ||
      typeof categoryName !== "string" ||
      !categoryName.trim()
    ) {
      return res
        .status(400)
        .json({ success: false, error: "Category name is required" });
    }

    const itemsInCategory = await getItemsByCategory(categoryName.trim());

    // MOVE ACTION
    if (action === "move") {
      if (!targetCategory || typeof targetCategory !== "string") {
        return res.status(400).json({
          success: false,
          error: "Missing or invalid targetCategory for move action",
        });
      }

      for (const item of itemsInCategory) {
        await updateItemCategory(item.id, String(targetCategory));
      }

      await deleteCategory(categoryName.trim());
      apiLogger.info(
        `Moved ${itemsInCategory.length} items from "${categoryName}" to "${targetCategory}" and deleted category`
      );
      return res.status(200).json({
        success: true,
        message: `Moved ${itemsInCategory.length} items to "${targetCategory}" and deleted category "${categoryName}"`,
      });
    }

    // CASCADE DELETE
    if (action === "cascade") {
      await deleteCategory(categoryName.trim(), true);
      apiLogger.info(
        `Category "${categoryName}" and all related items/subcategories deleted (cascade)`
      );
      return res.status(200).json({
        success: true,
        message: `Category "${categoryName}" and all related items/subcategories deleted (cascade)`,
      });
    }

    // DEFAULT DELETE
    const success = await deleteCategory(categoryName.trim());
    if (!success) {
      apiLogger.warn(`Attempted to delete non-existent category "${categoryName}"`);
      return res
        .status(404)
        .json({ success: false, error: "Category not found" });
    }

    apiLogger.info(`Category "${categoryName}" deleted successfully`);
    res.status(200).json({
      success: true,
      message: `Category "${categoryName}" deleted successfully`,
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
 * Global error handler for category router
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
