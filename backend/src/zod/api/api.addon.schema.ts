import { z } from "zod";

export const createAddonSchema = z.object({
  name: z.string().min(1),
});

export const updateAddonSchema = z.object({
  oldName: z.string().min(1),
  newName: z.string().min(1),
});

export const deleteAddonSchema = z.object({
  name: z.string().min(1),
});
