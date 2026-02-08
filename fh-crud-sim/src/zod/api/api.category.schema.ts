import { z } from "zod";

export const createCategorySchema = z.object({
  name: z.string().min(1),
});

export const updateCategorySchema = z.object({
  oldName: z.string().min(1),
  newName: z.string().min(1),
});

export const deleteCategoryParamsSchema = z.object({
  name: z.string().min(1),
});

export const deleteCategoryQuerySchema = z.object({
  action: z.enum(["move", "cascade"]).optional(),
  targetCategory: z.string().optional(),
});
