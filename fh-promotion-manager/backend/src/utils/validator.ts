import { z } from "zod"

export const PromoTypeEnum = z.enum(["percentage", "fixed", "item"])

export const PromoStatusEnum = z.enum(["active", "inactive", "expired"])

const promoBaseSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  type: PromoTypeEnum,
  value: z.string().min(1),
  min_order_value: z.number().nonnegative().nullable().optional(),
  start_datetime: z.coerce.date(),
  end_datetime: z.coerce.date(),
  status: PromoStatusEnum.optional(),
  usage_limit: z.number().int().positive().nullable().optional(),
  usage_count: z.number().int().nonnegative().optional(),
})

const createPromotionBodySchema = promoBaseSchema.extend({
  code: z.string().min(1).nullable().optional(),
})

const updatePromotionBodySchema = promoBaseSchema
  .partial()
  .extend({
    code: z.string().optional(),
  })

export const createPromotionSchema = z.object({
  body: createPromotionBodySchema,
})

export const updatePromotionSchema = z.object({
  body: updatePromotionBodySchema,
  params: z.object({
    id: z.string().regex(/^\d+$/, "Invalid ID"),
  }),
})

export const validatePromoSchema = z.object({
  body: z.object({
    code: z.string().min(1),
    cart_total: z.number().min(0),
  }),
})

export const updateStatusSchema = z.object({
  body: z.object({
    status: PromoStatusEnum,
  }),
  params: z.object({
    id: z.string().regex(/^\d+$/, "Invalid ID"),
  }),
})

export type CreatePromotionInput = z.infer<typeof createPromotionBodySchema>
export type UpdatePromotionInput = z.infer<typeof updatePromotionBodySchema>
export type ValidatePromoInput = z.infer<typeof validatePromoSchema>
