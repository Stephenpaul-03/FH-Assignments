import express, { Request, Response, NextFunction } from "express";
import {
  getIngredients,
  addIngredient,
  deleteIngredient,
  updateIngredientName,
} from "../db/ingredients.services";
import { apiLogger } from "../utils/logger";

import {
  createIngredientSchema,
  updateIngredientSchema,
  deleteIngredientParamsSchema,
} from "../zod/api/api.ingredient.schema";

import { AppError } from "../errors/appError";

const router = express.Router();

/**
 * GET /api/ingredients
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const ingredients = await getIngredients();

    apiLogger.info(`Fetched ${ingredients.length} ingredients`);

    res.json({ success: true, data: ingredients });
  } catch (err) {
    next(new AppError("INGREDIENT_FETCH_FAILED", err));
  }
});

/**
 * POST /api/ingredients
 */
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = createIngredientSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new AppError(
        "INGREDIENT_INVALID_DATA",
        parsed.error.flatten()
      );
    }

    const { name } = parsed.data;

    await addIngredient(name);

    apiLogger.info(`Ingredient "${name}" created successfully`);

    res.status(201).json({
      success: true,
      message: `Ingredient "${name}" created successfully`,
    });
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("INGREDIENT_CREATE_FAILED", err));
  }
});

/**
 * PUT /api/ingredients
 */
router.put("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = updateIngredientSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new AppError(
        "INGREDIENT_INVALID_RENAME_DATA",
        parsed.error.flatten()
      );
    }

    const { oldName, newName } = parsed.data;

    const success = await updateIngredientName(oldName, newName);

    if (!success) {
      throw new AppError("INGREDIENT_NOT_FOUND", { oldName });
    }

    apiLogger.info(`Ingredient renamed from "${oldName}" to "${newName}"`);

    res.json({
      success: true,
      message: `Ingredient "${oldName}" renamed to "${newName}"`,
    });
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("INGREDIENT_RENAME_FAILED", err));
  }
});

/**
 * DELETE /api/ingredients/:name
 */
router.delete(
  "/:name",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = deleteIngredientParamsSchema.safeParse(req.params);

      if (!parsed.success) {
        throw new AppError(
          "INGREDIENT_INVALID_NAME",
          parsed.error.flatten()
        );
      }

      const { name } = parsed.data;

      const success = await deleteIngredient(name);

      if (!success) {
        throw new AppError("INGREDIENT_NOT_FOUND", { name });
      }

      apiLogger.info(`Ingredient "${name}" deleted successfully`);

      res.json({
        success: true,
        message: `Ingredient "${name}" deleted successfully`,
      });
    } catch (err) {
      if (err instanceof AppError) return next(err);
      next(new AppError("INGREDIENT_DELETE_FAILED", err));
    }
  }
);

export default router;
