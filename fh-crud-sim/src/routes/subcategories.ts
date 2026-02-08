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

import { AppError } from "../errors/appError";

const router = express.Router();

/**
 * GET /api/subcategories
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await getCategories();

    const result = categories.map((c: any) => ({
      category: c.name,
      subcategories: (c.subcategories || []).map((s: any) => s.name),
    }));

    apiLogger.info(`Fetched ${result.length} categories with subcategories`);

    res.json({ success: true, data: result });
  } catch (err) {
    next(new AppError("SUBCATEGORY_FETCH_FAILED", err));
  }
});

/**
 * POST /api/subcategories
 */
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = createSubcategorySchema.safeParse(req.body);

    if (!parsed.success) {
      throw new AppError(
        "SUBCATEGORY_INVALID_DATA",
        parsed.error.flatten()
      );
    }

    const { category, name } = parsed.data;

    await addSubcategory(category, name);

    apiLogger.info(`Subcategory "${name}" added under "${category}"`);

    res.status(201).json({
      success: true,
      message: `Subcategory "${name}" added to category "${category}"`,
    });
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("SUBCATEGORY_CREATE_FAILED", err));
  }
});

/**
 * PUT /api/subcategories
 */
router.put("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = updateSubcategorySchema.safeParse(req.body);

    if (!parsed.success) {
      throw new AppError(
        "SUBCATEGORY_INVALID_RENAME_DATA",
        parsed.error.flatten()
      );
    }

    const { category, oldName, newName } = parsed.data;

    const success = await updateSubcategoryName(category, oldName, newName);

    if (!success) {
      throw new AppError("SUBCATEGORY_NOT_FOUND", {
        category,
        oldName,
      });
    }

    apiLogger.info(
      `Renamed subcategory "${oldName}" → "${newName}" under "${category}"`
    );

    res.json({
      success: true,
      message: `Subcategory "${oldName}" renamed to "${newName}" under "${category}"`,
    });
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("SUBCATEGORY_RENAME_FAILED", err));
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
        throw new AppError(
          "SUBCATEGORY_INVALID_PARAMS",
          paramsParsed.error.flatten()
        );
      }

      if (!queryParsed.success) {
        throw new AppError(
          "SUBCATEGORY_INVALID_QUERY",
          queryParsed.error.flatten()
        );
      }

      const { category, name } = paramsParsed.data;
      const { action, targetSubcategory } = queryParsed.data;

      const items = await getItemsBySubcategory(category, name);

      // Subcategory contains items
      if (items.length > 0) {
        // No action provided
        if (!action) {
          throw new AppError("SUBCATEGORY_ACTION_REQUIRED", {
            category,
            name,
            items: items.length,
          });
        }

        // MOVE ITEMS
        if (action === "move") {
          if (!targetSubcategory) {
            throw new AppError("SUBCATEGORY_MOVE_TARGET_REQUIRED");
          }

          // Move all items
          for (const item of items) {
            await updateItemSubcategory(item.id, targetSubcategory);
          }

          await deleteSubcategory(category, name);

          apiLogger.info(
            `Moved ${items.length} items from "${name}" → "${targetSubcategory}" under "${category}" and deleted subcategory`
          );

          return res.json({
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
            `Cascaded: Deleted subcategory "${name}" and ${items.length} items`
          );

          return res.json({
            success: true,
            message: `Subcategory "${name}" and ${items.length} items deleted (cascade)`,
          });
        }

        // Invalid action
        throw new AppError("SUBCATEGORY_INVALID_ACTION", { action });
      }

      // EMPTY SUBCATEGORY
      const success = await deleteSubcategory(category, name);

      if (!success) {
        throw new AppError("SUBCATEGORY_NOT_FOUND", { category, name });
      }

      apiLogger.info(
        `Deleted empty subcategory "${name}" under "${category}"`
      );

      res.json({
        success: true,
        message: `Subcategory "${name}" under "${category}" deleted successfully`,
      });
    } catch (err) {
      if (err instanceof AppError) return next(err);
      next(new AppError("SUBCATEGORY_DELETE_FAILED", err));
    }
  }
);

export default router;
