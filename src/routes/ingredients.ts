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

const router = express.Router();

/**
 * GET /api/ingredients
 * Fetch all ingredients
 */
router.get("/", async (req: Request, res: Response) => {
  try {
    const ingredients = await getIngredients();
    apiLogger.info(`Fetched ${ingredients.length} ingredients`);
    res.status(200).json({ success: true, data: ingredients });
  } catch (err) {
    apiLogger.error("Error fetching ingredients:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to fetch ingredients",
      details: (err as Error).message,
    });
  }
});

/**
 * POST /api/ingredients
 * Add a new ingredient
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const parsed = createIngredientSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid ingredient data",
        details: parsed.error.flatten(),
      });
    }

    const { name } = parsed.data;

    await addIngredient(name);
    apiLogger.info(`Ingredient "${name}" created successfully`);

    res.status(201).json({
      success: true,
      message: `Ingredient "${name}" created successfully`,
    });
  } catch (err) {
    apiLogger.error("Error creating ingredient:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to create ingredient",
      details: (err as Error).message,
    });
  }
});

/**
 * PUT /api/ingredients
 * Rename an ingredient
 */
router.put("/", async (req: Request, res: Response) => {
  try {
    const parsed = updateIngredientSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid ingredient rename data",
        details: parsed.error.flatten(),
      });
    }

    const { oldName, newName } = parsed.data;

    const success = await updateIngredientName(oldName, newName);

    if (!success) {
      apiLogger.warn(`Ingredient "${oldName}" not found for rename`);
      return res.status(404).json({
        success: false,
        error: `Ingredient "${oldName}" not found`,
      });
    }

    apiLogger.info(`Ingredient renamed from "${oldName}" to "${newName}"`);

    res.status(200).json({
      success: true,
      message: `Ingredient "${oldName}" renamed to "${newName}"`,
    });
  } catch (err) {
    apiLogger.error("Error updating ingredient:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to rename ingredient",
      details: (err as Error).message,
    });
  }
});

/**
 * DELETE /api/ingredients/:name
 * Delete an ingredient
 */
router.delete("/:name", async (req: Request, res: Response) => {
  try {
    const parsed = deleteIngredientParamsSchema.safeParse(req.params);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid ingredient name",
        details: parsed.error.flatten(),
      });
    }

    const { name } = parsed.data;

    const success = await deleteIngredient(name);
    if (!success) {
      apiLogger.warn(`Attempted to delete non-existent ingredient "${name}"`);
      return res.status(404).json({
        success: false,
        error: `Ingredient "${name}" not found`,
      });
    }

    apiLogger.info(`Ingredient "${name}" deleted successfully`);

    res.status(200).json({
      success: true,
      message: `Ingredient "${name}" deleted successfully`,
    });
  } catch (err) {
    apiLogger.error("Error deleting ingredient:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to delete ingredient",
      details: (err as Error).message,
    });
  }
});

/**
 * Local error handler
 */
router.use((err: any, req: Request, res: Response, next: NextFunction) => {
  apiLogger.error("Unhandled error in /api/ingredients route:", { error: err });
  res.status(500).json({
    success: false,
    error: "Internal server error in ingredients route",
    details: (err as Error).message,
  });
});

export default router;
