import { $Enums } from "@prisma/client"

export type PromoType = $Enums.PromoType
export type PromoStatus = $Enums.PromoStatus

export interface CreatePromotionInput {
  code: string
  title: string
  description?: string | null
  type: PromoType
  value: string
  min_order_value?: number | null
  start_datetime: Date
  end_datetime: Date
  status?: PromoStatus
  usage_limit?: number | null
}

export interface UpdatePromotionInput {
  code?: string
  title?: string
  description?: string | null
  type?: PromoType
  value?: string
  min_order_value?: number | null
  start_datetime?: Date
  end_datetime?: Date
  status?: PromoStatus
  usage_limit?: number | null
}

export type Promotion = any
