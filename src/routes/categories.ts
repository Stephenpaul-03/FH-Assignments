import express, { Request, Response, NextFunction } from "express";
import {
  getCategories,
  addCategory,
  updateCategoryName,
  deleteCategory,
  getItemsByCategory,
  updateItemCategory,
} from "../utils-db";

const router = express.Router();

/**
 * GET /api/categories
 * Fetch all categories and their subcategories
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await getCategories();
    res.status(200).json(categories);
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/categories
 * Create a new category
 */
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name } = req.body;
    if (!name)
      return res.status(400).json({ error: "Category name is required" });

    await addCategory(name);
    res
      .status(201)
      .json({ message: `Category "${name}" created successfully` });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/categories
 * Rename an existing category
 */
router.put("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { oldName, newName } = req.body;

    if (!oldName || !newName)
      return res
        .status(400)
        .json({ error: "Both oldName and newName are required" });

    const success = await updateCategoryName(oldName, newName);
    if (!success) return res.status(404).json({ error: "Category not found" });

    res
      .status(200)
      .json({ message: `Category renamed to "${newName}" successfully` });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/categories/:name
 * Delete a category
 * - If it has subcategories or items, can use ?action=cascade or ?action=move
 */
router.delete("/:name", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categoryName = req.params.name;
    const { action, targetCategory } = req.query;

    const itemsInCategory = await getItemsByCategory(categoryName);

    // if moving items to another category
    if (action === "move") {
      if (!targetCategory)
        return res.status(400).json({ error: "Missing targetCategory query param for move action" });

      for (const item of itemsInCategory) {
        await updateItemCategory(item.id, String(targetCategory));
      }

      await deleteCategory(categoryName);
      return res.status(200).json({
        message: `Moved ${itemsInCategory.length} items to "${targetCategory}" and deleted category "${categoryName}".`,
      });
    }

    // if cascade delete requested
    if (action === "cascade") {
      await deleteCategory(categoryName, true);
      return res.status(200).json({
        message: `Category "${categoryName}" and all related items/subcategories deleted (cascade).`,
      });
    }

    // default delete (handles auto-subcategory cleanup internally)
    const success = await deleteCategory(categoryName);
    if (!success) return res.status(404).json({ error: "Category not found" });

    res.status(200).json({ message: `Category "${categoryName}" deleted successfully` });
  } catch (err) {
    next(err);
  }
});


export default router;
