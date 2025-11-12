import express, { Request, Response, NextFunction } from "express";
import {
  getIngredients,
  addIngredient,
  deleteIngredient,
  updateIngredientName,
} from "../db/ingredients.services";

const router = express.Router();

/**
 * GET /api/ingredients
 * Fetch all ingredients
 */
router.get("/", async (req: Request, res: Response) => {
  try {
    const ingredients = await getIngredients();
    res.status(200).json({ success: true, data: ingredients });
  } catch (err) {
    console.error("Error fetching ingredients:", err);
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
    const { name } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        error: "Ingredient name is required and must be a valid string",
      });
    }

    await addIngredient(name.trim());
    res.status(201).json({
      success: true,
      message: `Ingredient "${name}" created successfully`,
    });
  } catch (err) {
    console.error("Error creating ingredient:", err);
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
    const { oldName, newName } = req.body;

    if (
      !oldName ||
      !newName ||
      typeof oldName !== "string" ||
      typeof newName !== "string"
    ) {
      return res.status(400).json({
        success: false,
        error: "Both oldName and newName must be valid strings",
      });
    }

    const success = await updateIngredientName(oldName.trim(), newName.trim());
    if (!success) {
      return res
        .status(404)
        .json({ success: false, error: `Ingredient "${oldName}" not found` });
    }

    res.status(200).json({
      success: true,
      message: `Ingredient "${oldName}" renamed to "${newName}"`,
    });
  } catch (err) {
    console.error("Error updating ingredient:", err);
    res.status(500).json({
      success: false,
      error: "Failed to rename ingredient",
      details: (err as Error).message,
    });
  }
});

/**
 * DELETE /api/ingredients/:name
 * Delete an ingredient (removes references in item-ingredient relations)
 */
router.delete("/:name", async (req: Request, res: Response) => {
  try {
    const name = req.params.name;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        error: "Ingredient name is required and must be a valid string",
      });
    }

    const success = await deleteIngredient(name.trim());
    if (!success) {
      return res
        .status(404)
        .json({ success: false, error: `Ingredient "${name}" not found` });
    }

    res.status(200).json({
      success: true,
      message: `Ingredient "${name}" deleted successfully`,
    });
  } catch (err) {
    console.error("Error deleting ingredient:", err);
    res.status(500).json({
      success: false,
      error: "Failed to delete ingredient",
      details: (err as Error).message,
    });
  }
});

/**
 * Local error handler for this router
 */
router.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("Unhandled error in /api/ingredients route:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error in ingredients route",
    details: (err as Error).message,
  });
});

export default router;
