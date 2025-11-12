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
} from "../db/item.services";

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
router.get("/", async (req: Request, res: Response) => {
  try {
    const items = await getAllItems();
    res.status(200).json({ success: true, data: items });
  } catch (err) {
    console.error("Error fetching all items:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch items",
      details: (err as Error).message,
    });
  }
});

/**
 * GET /api/items/by-category/:category
 * Fetch items belonging to a specific category
 */
router.get("/by-category/:category", async (req: Request, res: Response) => {
  try {
    const category = req.params.category;
    if (!category || typeof category !== "string" || !category.trim()) {
      return res
        .status(400)
        .json({ success: false, error: "Invalid category name" });
    }

    const items = await getItemsByCategory(category.trim());
    res.status(200).json({ success: true, data: items });
  } catch (err) {
    console.error("Error fetching items by category:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch items by category",
      details: (err as Error).message,
    });
  }
});

/**
 * GET /api/items/by-subcategory/:category/:subcategory
 * Fetch items belonging to a specific subcategory
 */
router.get(
  "/by-subcategory/:category/:subcategory",
  async (req: Request, res: Response) => {
    try {
      const { category, subcategory } = req.params;

      if (!category || !subcategory) {
        return res.status(400).json({
          success: false,
          error: "Both category and subcategory are required",
        });
      }

      const items = await getItemsBySubcategory(category.trim(), subcategory.trim());
      res.status(200).json({ success: true, data: items });
    } catch (err) {
      console.error("Error fetching items by subcategory:", err);
      res.status(500).json({
        success: false,
        error: "Failed to fetch items by subcategory",
        details: (err as Error).message,
      });
    }
  }
);

/**
 * GET /api/items/:id
 * Fetch a single item by ID
 */
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (!id || isNaN(Number(id))) {
      return res
        .status(400)
        .json({ success: false, error: "Invalid item ID format" });
    }

    const item = await getItemById(id);
    if (!item) {
      return res.status(404).json({ success: false, error: "Item not found" });
    }

    res.status(200).json({ success: true, data: item });
  } catch (err) {
    console.error("Error fetching item by ID:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch item by ID",
      details: (err as Error).message,
    });
  }
});

/**
 * POST /api/items
 * Create a new item
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const body = req.body;

    if (!body.name || !body.category || typeof body.cost !== "number") {
      return res.status(400).json({
        success: false,
        error: "Missing or invalid fields: name, cost, category",
      });
    }

    await addItem({
      id: "",
      name: String(body.name).trim(),
      desc: body.desc || "",
      cost: Number(body.cost),
      category: String(body.category).trim(),
      subcategory: body.subcategory || null,
      isVeg: body.isVeg ?? true,
      ingredients: Array.isArray(body.ingredients) ? body.ingredients : [],
      addons: Array.isArray(body.addons) ? body.addons : [],
    });

    res.status(201).json({ success: true, message: "Item created successfully" });
  } catch (err) {
    console.error("Error creating item:", err);
    res.status(500).json({
      success: false,
      error: "Failed to create item",
      details: (err as Error).message,
    });
  }
});

/**
 * PUT /api/items/:id
 * Update an existing item
 */
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (!id || isNaN(Number(id))) {
      return res
        .status(400)
        .json({ success: false, error: "Invalid item ID format" });
    }

    const updated = req.body;
    const success = await updateItemById(id, updated);

    if (!success) {
      return res.status(404).json({ success: false, error: "Item not found" });
    }

    res.status(200).json({ success: true, message: "Item updated successfully" });
  } catch (err) {
    console.error("Error updating item:", err);
    res.status(500).json({
      success: false,
      error: "Failed to update item",
      details: (err as Error).message,
    });
  }
});

/**
 * PATCH /api/items/:id/category
 * Move an item to another category
 */
router.patch("/:id/category", async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const { newCategory } = req.body;

    if (!id || isNaN(Number(id)) || !newCategory) {
      return res.status(400).json({
        success: false,
        error: "Item ID and newCategory are required",
      });
    }

    const success = await updateItemCategory(id, newCategory.trim());
    if (!success) {
      return res.status(404).json({ success: false, error: "Item not found" });
    }

    res.status(200).json({ success: true, message: "Item moved to new category" });
  } catch (err) {
    console.error("Error updating item category:", err);
    res.status(500).json({
      success: false,
      error: "Failed to update item category",
      details: (err as Error).message,
    });
  }
});

/**
 * PATCH /api/items/:id/subcategory
 * Move an item to another subcategory
 */
router.patch("/:id/subcategory", async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const { newSubcategory } = req.body;

    if (!id || isNaN(Number(id)) || !newSubcategory) {
      return res.status(400).json({
        success: false,
        error: "Item ID and newSubcategory are required",
      });
    }

    const success = await updateItemSubcategory(id, newSubcategory.trim());
    if (!success) {
      return res.status(404).json({ success: false, error: "Item not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Item moved to new subcategory" });
  } catch (err) {
    console.error("Error updating item subcategory:", err);
    res.status(500).json({
      success: false,
      error: "Failed to update item subcategory",
      details: (err as Error).message,
    });
  }
});

/**
 * DELETE /api/items/:id
 * Delete an item by ID
 */
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (!id || isNaN(Number(id))) {
      return res
        .status(400)
        .json({ success: false, error: "Invalid item ID format" });
    }

    const success = await deleteItemById(id);
    if (!success) {
      return res.status(404).json({ success: false, error: "Item not found" });
    }

    res.status(200).json({ success: true, message: "Item deleted successfully" });
  } catch (err) {
    console.error("Error deleting item:", err);
    res.status(500).json({
      success: false,
      error: "Failed to delete item",
      details: (err as Error).message,
    });
  }
});

/**
 * Local error handler for this router
 */
router.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("Unhandled error in /api/items route:", err);
  res.status(500).json({
    success: false,
    error: "Internal server error in items route",
    details: (err as Error).message,
  });
});

export default router;
