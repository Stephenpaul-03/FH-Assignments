import { z } from "zod";

export const createIngredientSchema = z.object({
  name: z.string().min(1),
});

export const updateIngredientSchema = z.object({
  oldName: z.string().min(1),
  newName: z.string().min(1),
});

export const deleteIngredientParamsSchema = z.object({
  name: z.string().min(1),
});
