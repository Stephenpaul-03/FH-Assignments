import { z } from "zod";

export const createSubcategorySchema = z.object({
  category: z.string().min(1),
  name: z.string().min(1),
});

export const updateSubcategorySchema = z.object({
  category: z.string().min(1),
  oldName: z.string().min(1),
  newName: z.string().min(1),
});

export const deleteSubcategoryParamsSchema = z.object({
  category: z.string().min(1),
  name: z.string().min(1),
});

export const deleteSubcategoryQuerySchema = z.object({
  action: z.enum(["move", "cascade"]).optional(),
  targetSubcategory: z.string().min(1).optional(),
});
