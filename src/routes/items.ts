import express, { Request, Response, NextFunction } from "express";
import {
  getAllItems,
  getItemById,
  getItemsByCategory,
  getItemsBySubcategory,
  addItem,
  updateItemById,
  updateItemCategory,
  updateItemSubcategory,
  deleteItemById,
} from "../utils-db";

const router = express.Router();

/**
 * ===============================
 * ITEM ROUTES (FULL CRUD)
 * ===============================
 */

/**
 * GET /api/items
 * Fetch all items
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const items = await getAllItems();
    res.status(200).json(items);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/items/by-category/:category
 * Fetch items belonging to a specific category
 */
router.get(
  "/by-category/:category",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const category = req.params.category;
      const items = await getItemsByCategory(category);
      res.status(200).json(items);
    } catch (err) {
      next(err);
    }
  }
);

/**
 * GET /api/items/by-subcategory/:category/:subcategory
 * Fetch items belonging to a specific subcategory
 */
router.get(
  "/by-subcategory/:category/:subcategory",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { category, subcategory } = req.params;
      const items = await getItemsBySubcategory(category, subcategory);
      res.status(200).json(items);
    } catch (err) {
      next(err);
    }
  }
);

/**
 * GET /api/items/:id
 * Fetch a single item by ID
 */
router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await getItemById(req.params.id);
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.status(200).json(item);
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/items
 * Create a new item
 */
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const body = req.body;

    if (!body.name || !body.cost || !body.category) {
      return res
        .status(400)
        .json({ error: "Missing required fields: name, cost, category" });
    }

    await addItem({
      id: "",
      name: body.name,
      desc: body.desc || "",
      cost: Number(body.cost),
      category: body.category,
      subcategory: body.subcategory || null,
      isVeg: body.isVeg ?? true,
      ingredients: body.ingredients || [],
      addons: body.addons || [],
    });

    res.status(201).json({ message: "Item created successfully" });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/items/:id
 * Update an existing item
 */
router.put("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const updated = req.body;

    const success = await updateItemById(id, updated);
    if (!success) return res.status(404).json({ error: "Item not found" });

    res.status(200).json({ message: "Item updated successfully" });
  } catch (err) {
    next(err);
  }
});

/**
 * PATCH /api/items/:id/category
 * Move an item to another category
 */
router.patch(
  "/:id/category",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      const { newCategory } = req.body;

      if (!newCategory)
        return res.status(400).json({ error: "Missing newCategory field" });

      const success = await updateItemCategory(id, newCategory);
      if (!success) return res.status(404).json({ error: "Item not found" });

      res.status(200).json({ message: "Item moved to new category" });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * PATCH /api/items/:id/subcategory
 * Move an item to another subcategory
 */
router.patch(
  "/:id/subcategory",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = req.params.id;
      const { newSubcategory } = req.body;

      if (!newSubcategory)
        return res
          .status(400)
          .json({ error: "Missing newSubcategory field" });

      const success = await updateItemSubcategory(id, newSubcategory);
      if (!success) return res.status(404).json({ error: "Item not found" });

      res.status(200).json({ message: "Item moved to new subcategory" });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * DELETE /api/items/:id
 * Delete an item by ID
 */
router.delete("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = req.params.id;
    const success = await deleteItemById(id);
    if (!success) return res.status(404).json({ error: "Item not found" });

    res.status(200).json({ message: "Item deleted successfully" });
  } catch (err) {
    next(err);
  }
});

export default router;
