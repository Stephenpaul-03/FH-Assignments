import express, { Request, Response, NextFunction } from "express";
import { getCategories } from "../db/categories.services";
import {
  deleteItemById,
  updateItemSubcategory,
  getItemsBySubcategory,
} from "../db/item.services";
import {
  addSubcategory,
  updateSubcategoryName,
  deleteSubcategory,
} from "../db/subcategory.services";
import { apiLogger } from "../utils/logger";

const router = express.Router();

/**
 * GET /api/subcategories
 * Fetch all subcategories grouped by category
 * Response: [{ category: string, subcategories: string[] }]
 */
router.get("/", async (req: Request, res: Response) => {
  try {
    const categories = await getCategories();
    const result = categories.map((c: any) => ({
      category: c.name,
      subcategories: Array.isArray(c.subcategories)
        ? c.subcategories.map((s: any) => s.name)
        : [],
    }));

    apiLogger.info(`Fetched ${result.length} categories with subcategories`);
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    apiLogger.error("Error fetching subcategories:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to fetch subcategories",
      details: (err as Error).message,
    });
  }
});

/**
 * POST /api/subcategories
 * Create a new subcategory inside a category
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const { category, name } = req.body;

    if (
      !category ||
      !name ||
      typeof category !== "string" ||
      typeof name !== "string"
    ) {
      return res.status(400).json({
        success: false,
        error: "Both category and subcategory name are required",
      });
    }

    await addSubcategory(category.trim(), name.trim());
    apiLogger.info(`Subcategory "${name.trim()}" added under "${category.trim()}"`);
    res.status(201).json({
      success: true,
      message: `Subcategory "${name}" added to category "${category}"`,
    });
  } catch (err) {
    apiLogger.error("Error adding subcategory:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to add subcategory",
      details: (err as Error).message,
    });
  }
});

/**
 * PUT /api/subcategories
 * Rename a subcategory
 */
router.put("/", async (req: Request, res: Response) => {
  try {
    const { category, oldName, newName } = req.body;

    if (
      !category ||
      !oldName ||
      !newName ||
      typeof category !== "string" ||
      typeof oldName !== "string" ||
      typeof newName !== "string"
    ) {
      return res.status(400).json({
        success: false,
        error: "Missing required fields: category, oldName, newName",
      });
    }

    const success = await updateSubcategoryName(
      category.trim(),
      oldName.trim(),
      newName.trim()
    );

    if (!success) {
      apiLogger.warn(
        `Subcategory "${oldName}" not found under category "${category}"`
      );
      return res
        .status(404)
        .json({ success: false, error: "Subcategory not found" });
    }

    apiLogger.info(
      `Renamed subcategory "${oldName}" → "${newName}" under "${category}"`
    );
    res.status(200).json({
      success: true,
      message: `Subcategory "${oldName}" renamed to "${newName}" under "${category}"`,
    });
  } catch (err) {
    apiLogger.error("Error renaming subcategory:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to rename subcategory",
      details: (err as Error).message,
    });
  }
});

/**
 * DELETE /api/subcategories/:category/:name
 * Delete a subcategory
 * Supports:
 *   ?action=cascade (delete items)
 *   ?action=move&targetSubcategory=<name> (move items)
 */
router.delete(
  "/:category/:name",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { category, name } = req.params;
      const rawAction = req.query.action;
      const rawTarget = req.query.targetSubcategory;

      const action = Array.isArray(rawAction) ? rawAction[0] : rawAction;
      const targetSubcategory = Array.isArray(rawTarget)
        ? rawTarget[0]
        : rawTarget;

      if (!category || !name) {
        return res.status(400).json({
          success: false,
          error: "Both category and subcategory name must be provided",
        });
      }

      const items = await getItemsBySubcategory(category.trim(), name.trim());

      if (items.length > 0) {
        if (!action) {
          apiLogger.warn(
            `Subcategory "${name}" under "${category}" has ${items.length} items but no action specified`
          );
          return res.status(400).json({
            success: false,
            error: `Subcategory "${name}" has ${items.length} items. Use ?action=move&targetSubcategory=<name> or ?action=cascade`,
          });
        }

        // MOVE ITEMS TO ANOTHER SUBCATEGORY
        if (action === "move") {
          if (!targetSubcategory || typeof targetSubcategory !== "string") {
            return res.status(400).json({
              success: false,
              error: "Missing or invalid targetSubcategory for move action",
            });
          }

          for (const item of items) {
            await updateItemSubcategory(item.id, targetSubcategory.trim());
          }

          await deleteSubcategory(category.trim(), name.trim());
          apiLogger.info(
            `Moved ${items.length} items from "${name}" to "${targetSubcategory}" under "${category}" and deleted old subcategory`
          );
          return res.status(200).json({
            success: true,
            message: `Moved ${items.length} items to "${targetSubcategory}" and deleted subcategory "${name}"`,
          });
        }

        // CASCADE DELETE ITEMS
        if (action === "cascade") {
          for (const item of items) {
            await deleteItemById(item.id);
          }

          await deleteSubcategory(category.trim(), name.trim());
          apiLogger.info(
            `Subcategory "${name}" and its ${items.length} items deleted (cascade)`
          );
          return res.status(200).json({
            success: true,
            message: `Subcategory "${name}" and all its ${items.length} items deleted (cascade)`,
          });
        }

        return res
          .status(400)
          .json({ success: false, error: "Invalid action type" });
      }

      // DELETE EMPTY SUBCATEGORY
      const success = await deleteSubcategory(category.trim(), name.trim());
      if (!success) {
        apiLogger.warn(
          `Attempted to delete non-existent subcategory "${name}" under "${category}"`
        );
        return res
          .status(404)
          .json({ success: false, error: "Subcategory not found" });
      }

      apiLogger.info(
        `Deleted empty subcategory "${name}" under category "${category}"`
      );
      res.status(200).json({
        success: true,
        message: `Subcategory "${name}" under "${category}" deleted successfully`,
      });
    } catch (err) {
      apiLogger.error("Error deleting subcategory:", { error: err });
      res.status(500).json({
        success: false,
        error: "Failed to delete subcategory",
        details: (err as Error).message,
      });
    }
  }
);

/**
 * Local error handler for subcategory router
 */
router.use((err: any, req: Request, res: Response, next: NextFunction) => {
  apiLogger.error("Unhandled error in /api/subcategories route:", { error: err });
  res.status(500).json({
    success: false,
    error: "Internal server error in subcategories route",
    details: (err as Error).message,
  });
});

export default router;
