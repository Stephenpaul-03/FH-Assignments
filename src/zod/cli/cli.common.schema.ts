import { z } from "zod";

// Generic non-empty trimmed string
export const cliNonEmptyString = z
  .string()
  .trim()
  .min(1, "Value cannot be empty");

// For item IDs (string IDs)
export const cliIdSchema = z
  .union([z.string(), z.number()])
  .transform((val) => String(val))
  .pipe(z.string().regex(/^\d+$/, "ID must be a positive integer"));
  
// Simple reusable non-empty string
export const nonEmptyStringSchema = z
  .string()
  .pipe(z.string().min(1))
  .transform((s) => s.trim());
