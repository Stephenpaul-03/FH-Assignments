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

import { AppError } from "../errors/appError";

const router = express.Router();

/**
 * GET /api/items
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const items = await getAllItems();
    res.json({ success: true, data: items });
  } catch (err) {
    next(new AppError("ITEM_FETCH_ALL_FAILED", err));
  }
});

/**
 * GET /api/items/by-category/:category
 */
router.get(
  "/by-category/:category",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = categoryParamsSchema.safeParse(req.params);

      if (!parsed.success) {
        throw new AppError(
          "ITEM_INVALID_CATEGORY_PARAM",
          parsed.error.flatten()
        );
      }

      const { category } = parsed.data;

      const items = await getItemsByCategory(category);

      res.json({ success: true, data: items });
    } catch (err) {
      if (err instanceof AppError) return next(err);
      next(new AppError("ITEM_FETCH_BY_CATEGORY_FAILED", err));
    }
  }
);

/**
 * GET /api/items/by-subcategory/:category/:subcategory
 */
router.get(
  "/by-subcategory/:category/:subcategory",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = subcategoryParamsSchema.safeParse(req.params);

      if (!parsed.success) {
        throw new AppError(
          "ITEM_INVALID_SUBCATEGORY_PARAM",
          parsed.error.flatten()
        );
      }

      const { category, subcategory } = parsed.data;

      const items = await getItemsBySubcategory(category, subcategory);

      res.json({ success: true, data: items });
    } catch (err) {
      if (err instanceof AppError) return next(err);
      next(new AppError("ITEM_FETCH_BY_SUBCATEGORY_FAILED", err));
    }
  }
);

/**
 * GET /api/items/:id
 */
router.get(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = idParamSchema.safeParse(req.params);

      if (!parsed.success) {
        throw new AppError("ITEM_INVALID_ID", parsed.error.flatten());
      }

      const { id } = parsed.data;

      const item = await getItemById(id);

      if (!item) {
        throw new AppError("ITEM_NOT_FOUND", { id });
      }

      res.json({ success: true, data: item });
    } catch (err) {
      if (err instanceof AppError) return next(err);
      next(new AppError("ITEM_FETCH_BY_ID_FAILED", err));
    }
  }
);

/**
 * POST /api/items
 */
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = createItemSchema.safeParse(req.body);

    if (!parsed.success) {
      throw new AppError("ITEM_INVALID_DATA", parsed.error.flatten());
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

    res.status(201).json({
      success: true,
      message: "Item created successfully",
    });
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("ITEM_CREATE_FAILED", err));
  }
});

/**
 * PUT /api/items/:id
 */
router.put("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const idParsed = idParamSchema.safeParse(req.params);
    const bodyParsed = updateItemSchema.safeParse(req.body);

    if (!idParsed.success || !bodyParsed.success) {
      throw new AppError("ITEM_INVALID_UPDATE_DATA", {
        params: idParsed.error?.flatten(),
        body: bodyParsed.error?.flatten(),
      });
    }

    const { id } = idParsed.data;

    const success = await updateItemById(id, bodyParsed.data);

    if (!success) {
      throw new AppError("ITEM_NOT_FOUND", { id });
    }

    res.json({ success: true, message: "Item updated successfully" });
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("ITEM_UPDATE_FAILED", err));
  }
});

/**
 * PATCH /api/items/:id/category
 */
router.patch(
  "/:id/category",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const idParsed = idParamSchema.safeParse(req.params);
      const bodyParsed = moveCategorySchema.safeParse(req.body);

      if (!idParsed.success || !bodyParsed.success) {
        throw new AppError("ITEM_INVALID_CATEGORY_UPDATE_DATA", {
          params: idParsed.error?.flatten(),
          body: bodyParsed.error?.flatten(),
        });
      }

      const { id } = idParsed.data;
      const { newCategory } = bodyParsed.data;

      const success = await updateItemCategory(id, newCategory);

      if (!success) {
        throw new AppError("ITEM_NOT_FOUND", { id });
      }

      res.json({
        success: true,
        message: "Item moved to new category",
      });
    } catch (err) {
      if (err instanceof AppError) return next(err);
      next(new AppError("ITEM_CATEGORY_UPDATE_FAILED", err));
    }
  }
);

/**
 * PATCH /api/items/:id/subcategory
 */
router.patch(
  "/:id/subcategory",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const idParsed = idParamSchema.safeParse(req.params);
      const bodyParsed = moveSubcategorySchema.safeParse(req.body);

      if (!idParsed.success || !bodyParsed.success) {
        throw new AppError("ITEM_INVALID_SUBCATEGORY_UPDATE_DATA", {
          params: idParsed.error?.flatten(),
          body: bodyParsed.error?.flatten(),
        });
      }

      const { id } = idParsed.data;
      const { newSubcategory } = bodyParsed.data;

      const success = await updateItemSubcategory(id, newSubcategory);

      if (!success) {
        throw new AppError("ITEM_NOT_FOUND", { id });
      }

      res.json({
        success: true,
        message: "Item moved to new subcategory",
      });
    } catch (err) {
      if (err instanceof AppError) return next(err);
      next(new AppError("ITEM_SUBCATEGORY_UPDATE_FAILED", err));
    }
  }
);

/**
 * DELETE /api/items/:id
 */
router.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = idParamSchema.safeParse(req.params);

      if (!parsed.success) {
        throw new AppError("ITEM_INVALID_ID", parsed.error.flatten());
      }

      const { id } = parsed.data;

      const success = await deleteItemById(id);

      if (!success) {
        throw new AppError("ITEM_NOT_FOUND", { id });
      }

      res.json({
        success: true,
        message: "Item deleted successfully",
      });
    } catch (err) {
      if (err instanceof AppError) return next(err);
      next(new AppError("ITEM_DELETE_FAILED", err));
    }
  }
);

export default router;
