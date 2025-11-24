import { z } from "zod"

export const createPromotionSchema = z.object({
  code: z.string(),
  title: z.string(),
  type: z.string(),
})

export type CreatePromotionInput = z.infer<typeof createPromotionSchema>
