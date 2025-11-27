import { z } from "zod";

export const builderSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  description: z.string().optional(),
  valueType: z.enum(["percentage", "flat", "item"]),
  value: z.string().min(1, "Required"),
  minCost: z.string().regex(/^\d+$/, "Numbers only"),
  usageLimit: z.string().regex(/^\d+$/, "Numbers only"),
  startDate: z.date(),
  startTime: z.date(),
  endDate: z.date().optional(),
  endTime: z.date().optional(),
  couponCode: z.string().optional(),
});

export type FormKeys = keyof z.infer<typeof builderSchema>;
