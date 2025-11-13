import { z } from "zod";

export const idParamSchema = z.object({
  id: z.string().regex(/^\d+$/, "ID must be a number"),
});

export const categoryParamsSchema = z.object({
  category: z.string().min(1),
});

export const subcategoryParamsSchema = z.object({
  category: z.string().min(1),
  subcategory: z.string().min(1),
});

export const createItemSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  cost: z.number().nonnegative(),
  category: z.string().min(1),
  subcategory: z.string().optional().nullable(),
  isVeg: z.boolean().optional(),
  ingredients: z.array(z.any()).optional(),
  addons: z.array(z.any()).optional(),
});

export const updateItemSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  cost: z.number().nonnegative().optional(),
  category: z.string().optional(),
  subcategory: z.string().optional(),
  isVeg: z.boolean().optional(),
  ingredients: z.array(z.any()).optional(),
  addons: z.array(z.any()).optional(),
});

export const moveCategorySchema = z.object({
  newCategory: z.string().min(1),
});

export const moveSubcategorySchema = z.object({
  newSubcategory: z.string().min(1),
});
