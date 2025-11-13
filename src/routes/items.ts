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

import {
  idParamSchema,
  categoryParamsSchema,
  subcategoryParamsSchema,
  createItemSchema,
  updateItemSchema,
  moveCategorySchema,
  moveSubcategorySchema,
} from "../zod/api/api.item.schema";

const router = express.Router();

/**
 * GET /api/items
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
 */
router.get("/by-category/:category", async (req: Request, res: Response) => {
  try {
    const parsed = categoryParamsSchema.safeParse(req.params);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid category name",
        details: parsed.error.flatten(),
      });
    }

    const { category } = parsed.data;
    const items = await getItemsByCategory(category);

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
 */
router.get(
  "/by-subcategory/:category/:subcategory",
  async (req: Request, res: Response) => {
    try {
      const parsed = subcategoryParamsSchema.safeParse(req.params);

      if (!parsed.success) {
        return res.status(400).json({
          success: false,
          error: "Invalid category or subcategory",
          details: parsed.error.flatten(),
        });
      }

      const { category, subcategory } = parsed.data;

      const items = await getItemsBySubcategory(category, subcategory);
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
 */
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const parsed = idParamSchema.safeParse(req.params);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid item ID format",
        details: parsed.error.flatten(),
      });
    }

    const { id } = parsed.data;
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
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const parsed = createItemSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid item data",
        details: parsed.error.flatten(),
      });
    }

    await addItem({
      name: parsed.data.name,
      desc: parsed.data.description ?? "",
      cost: parsed.data.cost,
      category: parsed.data.category,
      subcategory: parsed.data.subcategory ?? null,
      isVeg: parsed.data.isVeg ?? true,
      ingredients: parsed.data.ingredients ?? [],
      addons: parsed.data.addons ?? [],
    });

    res
      .status(201)
      .json({ success: true, message: "Item created successfully" });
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
 */
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const idParsed = idParamSchema.safeParse(req.params);
    const bodyParsed = updateItemSchema.safeParse(req.body);

    if (!idParsed.success || !bodyParsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid update data",
        details: {
          params: idParsed.error?.flatten(),
          body: bodyParsed.error?.flatten(),
        },
      });
    }

    const { id } = idParsed.data;

    const success = await updateItemById(id, bodyParsed.data);

    if (!success) {
      return res.status(404).json({ success: false, error: "Item not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Item updated successfully" });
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
 */
router.patch("/:id/category", async (req: Request, res: Response) => {
  try {
    const idParsed = idParamSchema.safeParse(req.params);
    const bodyParsed = moveCategorySchema.safeParse(req.body);

    if (!idParsed.success || !bodyParsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid data",
        details: {
          params: idParsed.error?.flatten(),
          body: bodyParsed.error?.flatten(),
        },
      });
    }

    const { id } = idParsed.data;
    const { newCategory } = bodyParsed.data;

    const success = await updateItemCategory(id, newCategory);

    if (!success) {
      return res.status(404).json({ success: false, error: "Item not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Item moved to new category" });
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
 */
router.patch("/:id/subcategory", async (req: Request, res: Response) => {
  try {
    const idParsed = idParamSchema.safeParse(req.params);
    const bodyParsed = moveSubcategorySchema.safeParse(req.body);

    if (!idParsed.success || !bodyParsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid data",
        details: {
          params: idParsed.error?.flatten(),
          body: bodyParsed.error?.flatten(),
        },
      });
    }

    const { id } = idParsed.data;
    const { newSubcategory } = bodyParsed.data;

    const success = await updateItemSubcategory(id, newSubcategory);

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
 */
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const parsed = idParamSchema.safeParse(req.params);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid item ID",
        details: parsed.error.flatten(),
      });
    }

    const { id } = parsed.data;

    const success = await deleteItemById(id);

    if (!success) {
      return res.status(404).json({ success: false, error: "Item not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Item deleted successfully" });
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
 * Error handler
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
