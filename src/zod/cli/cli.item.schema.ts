import { z } from "zod";

const trimmedString = z
  .string()
  .pipe(z.string().min(1))
  .transform((s) => s.trim());

export const cliCreateItemSchema = z.object({
  name: trimmedString,
  desc: z.string().optional(),
  cost: z.number().refine((v) => v > 0, {
    message: "Cost must be a positive number",
  }),
  category: trimmedString,
  subcategory: z
    .string()
    .transform((s) => s.trim())
    .nullable()
    .optional(),
  isVeg: z.boolean(),
  ingredients: z.array(trimmedString),
  addons: z.array(trimmedString),
});

export type CLICreateItemInput = z.infer<typeof cliCreateItemSchema>;
