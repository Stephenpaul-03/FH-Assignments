import express, { Request, Response, NextFunction } from "express";
import {
  getCategories,
  addSubcategory,
  updateSubcategoryName,
  deleteSubcategory,
  getItemsBySubcategory,
  updateItemSubcategory,
  deleteItemById,
} from "../utils-db";

const router = express.Router();

/**
 * GET /api/subcategories
 * Fetch all subcategories grouped by category
 * Response: [{ category: string, subcategories: string[] }]
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    // getCategories() returns array: [{ id, name, subcategories: [{ id, name }] }]
    const categories = await getCategories();

    // Normalize to { category: <name>, subcategories: [<names>] }
    const result: { category: string; subcategories: string[] }[] = categories.map(
      (c: any) => ({
        category: c.name,
        subcategories: Array.isArray(c.subcategories)
          ? c.subcategories.map((s: any) => s.name)
          : [],
      })
    );

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/subcategories
 * Create a new subcategory inside a category
 */
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category, name } = req.body;

    if (!category || !name)
      return res.status(400).json({ error: "Both category and subcategory name are required" });

    await addSubcategory(category, name);
    res.status(201).json({ message: `Subcategory "${name}" added to category "${category}"` });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/subcategories
 * Rename a subcategory
 */
router.put("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category, oldName, newName } = req.body;

    if (!category || !oldName || !newName)
      return res.status(400).json({
        error: "Missing required fields: category, oldName, newName",
      });

    const success = await updateSubcategoryName(category, oldName, newName);
    if (!success) return res.status(404).json({ error: "Subcategory not found" });

    res
      .status(200)
      .json({ message: `Subcategory "${oldName}" renamed to "${newName}" under "${category}"` });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/subcategories/:category/:name
 * Delete a subcategory
 * If items exist in it, you can use query params:
 *   ?action=cascade (delete items)
 *   ?action=move&targetSubcategory=<name> (move items)
 */
router.delete("/:category/:name", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { category, name } = req.params;
    const rawAction = req.query.action;
    const rawTarget = req.query.targetSubcategory;

    // normalize query params to strings
    const action = Array.isArray(rawAction) ? rawAction[0] : rawAction;
    const targetSubcategory = Array.isArray(rawTarget) ? rawTarget[0] : rawTarget;

    const items = await getItemsBySubcategory(category, name);

    if (items.length > 0) {
      if (!action)
        return res.status(400).json({
          message:
            `Subcategory "${name}" has ${items.length} items. ` +
            `Use ?action=move&targetSubcategory=<name> or ?action=cascade`,
        });

      // move items to another subcategory
      if (action === "move") {
        if (!targetSubcategory)
          return res
            .status(400)
            .json({ error: "Missing targetSubcategory for move operation" });

        for (const item of items) {
          await updateItemSubcategory(item.id, String(targetSubcategory));
        }

        // After moving, remove the subcategory
        await deleteSubcategory(category, name);
        return res.status(200).json({
          message: `Moved ${items.length} items to "${targetSubcategory}" and deleted subcategory "${name}"`,
        });
      }

      // cascade delete (remove items)
      if (action === "cascade") {
        for (const item of items) {
          await deleteItemById(item.id);
        }
        await deleteSubcategory(category, name);
        return res.status(200).json({
          message: `Subcategory "${name}" and all its ${items.length} items deleted (cascade)`,
        });
      }

      return res.status(400).json({ error: "Invalid action type" });
    }

    // delete empty subcategory
    const success = await deleteSubcategory(category, name);
    if (!success) return res.status(404).json({ error: "Subcategory not found" });

    res
      .status(200)
      .json({ message: `Subcategory "${name}" under "${category}" deleted successfully` });
  } catch (err) {
    next(err);
  }
});

export default router;
