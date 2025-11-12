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

const router = express.Router();

/**
 * GET /api/categories
 * Fetch all categories and their subcategories
 */
router.get("/", async (req: Request, res: Response) => {
  try {
    const categories = await getCategories();
    res.status(200).json({ success: true, data: categories });
  } catch (err) {
    console.error("Error fetching categories:", err);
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
    res.status(201).json({
      success: true,
      message: `Category "${name}" created successfully`,
    });
  } catch (err) {
    console.error("Error creating category:", err);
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
      return res
        .status(404)
        .json({ success: false, error: "Category not found" });
    }

    res.status(200).json({
      success: true,
      message: `Category renamed from "${oldName}" to "${newName}" successfully`,
    });
  } catch (err) {
    console.error("Error updating category:", err);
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

    if (!categoryName || typeof categoryName !== "string" || !categoryName.trim()) {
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
      return res.status(200).json({
        success: true,
        message: `Moved ${itemsInCategory.length} items to "${targetCategory}" and deleted category "${categoryName}"`,
      });
    }

    // CASCADE DELETE
    if (action === "cascade") {
      await deleteCategory(categoryName.trim(), true);
      return res.status(200).json({
        success: true,
        message: `Category "${categoryName}" and all related items/subcategories deleted (cascade)`,
      });
    }

    // DEFAULT DELETE
    const success = await deleteCategory(categoryName.trim());
    if (!success) {
      return res
        .status(404)
        .json({ success: false, error: "Category not found" });
    }

    res.status(200).json({
      success: true,
      message: `Category "${categoryName}" deleted successfully`,
    });
  } catch (err) {
    console.error("Error deleting category:", err);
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
  console.error("Unhandled error in /api/categories:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error in category route",
    details: (err as Error).message,
  });
});

export default router;
