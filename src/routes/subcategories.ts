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

import {
  createSubcategorySchema,
  updateSubcategorySchema,
  deleteSubcategoryParamsSchema,
  deleteSubcategoryQuerySchema,
} from "../zod/api/api.subcategory.schema";

const router = express.Router();

/**
 * GET /api/subcategories
 */
router.get("/", async (req: Request, res: Response) => {
  try {
    const categories = await getCategories();

    const result = categories.map((c: any) => ({
      category: c.name,
      subcategories: (c.subcategories || []).map((s: any) => s.name),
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
 * Create a new subcategory
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const parsed = createSubcategorySchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid subcategory data",
        details: parsed.error.flatten(),
      });
    }

    const { category, name } = parsed.data;

    await addSubcategory(category, name);

    apiLogger.info(`Subcategory "${name}" added under "${category}"`);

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
    const parsed = updateSubcategorySchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid rename data",
        details: parsed.error.flatten(),
      });
    }

    const { category, oldName, newName } = parsed.data;

    const success = await updateSubcategoryName(category, oldName, newName);

    if (!success) {
      apiLogger.warn(
        `Subcategory "${oldName}" not found under category "${category}"`
      );
      return res.status(404).json({
        success: false,
        error: "Subcategory not found",
      });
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
 */
router.delete(
  "/:category/:name",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const paramsParsed = deleteSubcategoryParamsSchema.safeParse(req.params);
      const queryParsed = deleteSubcategoryQuerySchema.safeParse(req.query);

      if (!paramsParsed.success) {
        return res.status(400).json({
          success: false,
          error: "Invalid category or subcategory name",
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

      const { category, name } = paramsParsed.data;
      const { action, targetSubcategory } = queryParsed.data;

      const items = await getItemsBySubcategory(category, name);

      // Subcategory has items
      if (items.length > 0) {
        // No action given
        if (!action) {
          apiLogger.warn(
            `Subcategory "${name}" under "${category}" has ${items.length} items but no action specified`
          );
          return res.status(400).json({
            success: false,
            error: `Subcategory "${name}" has ${items.length} items. Use ?action=move&targetSubcategory=<name> or ?action=cascade.`,
          });
        }

        // MOVE ITEMS
        if (action === "move") {
          if (!targetSubcategory) {
            return res.status(400).json({
              success: false,
              error: "targetSubcategory is required for move action",
            });
          }

          for (const item of items) {
            await updateItemSubcategory(item.id, targetSubcategory);
          }

          await deleteSubcategory(category, name);

          apiLogger.info(
            `Moved ${items.length} items from "${name}" to "${targetSubcategory}" under "${category}" and deleted old subcategory`
          );

          return res.status(200).json({
            success: true,
            message: `Moved ${items.length} items to "${targetSubcategory}" and deleted subcategory "${name}"`,
          });
        }

        // CASCADE DELETE
        if (action === "cascade") {
          for (const item of items) {
            await deleteItemById(item.id);
          }

          await deleteSubcategory(category, name);

          apiLogger.info(
            `Subcategory "${name}" and its ${items.length} items deleted (cascade)`
          );

          return res.status(200).json({
            success: true,
            message: `Subcategory "${name}" and ${items.length} items deleted (cascade)`,
          });
        }

        return res.status(400).json({
          success: false,
          error: "Invalid action type",
        });
      }

      // EMPTY SUBCATEGORY DELETE
      const success = await deleteSubcategory(category, name);

      if (!success) {
        apiLogger.warn(
          `Attempted to delete non-existent subcategory "${name}" under "${category}"`
        );
        return res.status(404).json({
          success: false,
          error: "Subcategory not found",
        });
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
 * Local error handler
 */
router.use((err: any, req: Request, res: Response, next: NextFunction) => {
  apiLogger.error("Unhandled error in /api/subcategories route:", {
    error: err,
  });
  res.status(500).json({
    success: false,
    error: "Internal server error in subcategories route",
    details: (err as Error).message,
  });
});

export default router;
