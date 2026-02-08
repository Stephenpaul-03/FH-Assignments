import { z } from "zod";
import { cliNonEmptyString } from "./cli.common.schema";

export const cliUpdateItemSchema = z.object({
  name: cliNonEmptyString,
  desc: z.string().optional(),
  cost: z
    .number()
    .refine((v) => v >= 0, { message: "Cost must be a non-negative number" }),
  category: cliNonEmptyString,
  subcategory: z
    .string()
    .transform((s) => s.trim())
    .nullable()
    .optional(),
  ingredients: z.array(cliNonEmptyString),
  addons: z.array(cliNonEmptyString),
});

export type CLIUpdateItemInput = z.infer<typeof cliUpdateItemSchema>;
