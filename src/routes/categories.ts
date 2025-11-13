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

import { AppError } from "../errors/appError";

const router = express.Router();

/**
 * GET /api/categories
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await getCategories();

    apiLogger.info(`Fetched ${categories.length} categories`);

    res.json({ success: true, data: categories });
  } catch (err) {
    next(new AppError("CATEGORY_FETCH_FAILED", err));
  }
});

/**
 * POST /api/categories
 */
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = createCategorySchema.safeParse(req.body);

    if (!parsed.success) {
      throw new AppError(
        "CATEGORY_INVALID_DATA",
        parsed.error.flatten()
      );
    }

    const { name } = parsed.data;

    await addCategory(name);
    apiLogger.info(`Category "${name}" created successfully`);

    res.status(201).json({
      success: true,
      message: `Category "${name}" created successfully`,
    });
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("CATEGORY_CREATE_FAILED", err));
  }
});

/**
 * PUT /api/categories
 */
router.put("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = updateCategorySchema.safeParse(req.body);

    if (!parsed.success) {
      throw new AppError(
        "CATEGORY_INVALID_RENAME_DATA",
        parsed.error.flatten()
      );
    }

    const { oldName, newName } = parsed.data;

    const success = await updateCategoryName(oldName, newName);

    if (!success) {
      throw new AppError("CATEGORY_NOT_FOUND", { oldName });
    }

    apiLogger.info(
      `Category renamed from "${oldName}" to "${newName}" successfully`
    );

    res.json({
      success: true,
      message: `Category renamed to "${newName}"`,
    });
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("CATEGORY_RENAME_FAILED", err));
  }
});

/**
 * DELETE /api/categories/:name
 */
router.delete(
  "/:name",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const paramsParsed = deleteCategoryParamsSchema.safeParse(req.params);
      const queryParsed = deleteCategoryQuerySchema.safeParse(req.query);

      if (!paramsParsed.success) {
        throw new AppError(
          "CATEGORY_INVALID_NAME",
          paramsParsed.error.flatten()
        );
      }

      if (!queryParsed.success) {
        throw new AppError(
          "CATEGORY_INVALID_QUERY",
          queryParsed.error.flatten()
        );
      }

      const { name } = paramsParsed.data;
      const { action, targetCategory } = queryParsed.data;

      const itemsInCategory = await getItemsByCategory(name);

      /** MOVE action */
      if (action === "move") {
        if (!targetCategory) {
          throw new AppError("CATEGORY_MOVE_TARGET_REQUIRED");
        }

        // Move items
        for (const item of itemsInCategory) {
          await updateItemCategory(item.id, targetCategory);
        }

        await deleteCategory(name);

        apiLogger.info(
          `Moved ${itemsInCategory.length} items from "${name}" to "${targetCategory}" and deleted category`
        );

        return res.json({
          success: true,
          message: `Moved ${itemsInCategory.length} items to "${targetCategory}" and deleted "${name}"`,
        });
      }

      /** CASCADE action */
      if (action === "cascade") {
        const success = await deleteCategory(name, true);

        if (!success) {
          throw new AppError("CATEGORY_CASCADE_DELETE_FAILED", { name });
        }

        apiLogger.info(
          `Category "${name}" and all related data deleted (cascade)`
        );

        return res.json({
          success: true,
          message: `Category "${name}" deleted with cascade`,
        });
      }

      /** DEFAULT DELETION */
      const success = await deleteCategory(name);

      if (!success) {
        throw new AppError("CATEGORY_NOT_FOUND", { name });
      }

      apiLogger.info(`Category "${name}" deleted successfully`);

      res.json({
        success: true,
        message: `Category "${name}" deleted successfully`,
      });
    } catch (err) {
      if (err instanceof AppError) return next(err);
      next(new AppError("CATEGORY_DELETE_FAILED", err));
    }
  }
);

export default router;
