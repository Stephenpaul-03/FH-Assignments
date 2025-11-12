import express, { Request, Response, NextFunction } from "express";
import {
  getIngredients,
  addIngredient,
  deleteIngredient,
  updateIngredientName,
} from "../utils-db";

const router = express.Router();

/**
 * GET /api/ingredients
 * Fetch all ingredients
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const ingredients = await getIngredients();
    res.status(200).json(ingredients);
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/ingredients
 * Add a new ingredient
 */
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Ingredient name is required" });

    await addIngredient(name);
    res.status(201).json({ message: `Ingredient "${name}" created successfully` });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/ingredients
 * Rename an ingredient
 */
router.put("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { oldName, newName } = req.body;

    if (!oldName || !newName)
      return res.status(400).json({ error: "Both oldName and newName are required" });

    const success = await updateIngredientName(oldName, newName);
    if (!success) return res.status(404).json({ error: "Ingredient not found" });

    res.status(200).json({ message: `Ingredient "${oldName}" renamed to "${newName}"` });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/ingredients/:name
 * Delete an ingredient
 * Cascade deletes any references in item-ingredient relations.
 */
router.delete("/:name", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const name = req.params.name;
    const success = await deleteIngredient(name);
    if (!success) return res.status(404).json({ error: "Ingredient not found" });

    res.status(200).json({ message: `Ingredient "${name}" deleted successfully` });
  } catch (err) {
    next(err);
  }
});

export default router;
