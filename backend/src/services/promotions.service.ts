import * as PromoRepo from "../repositories/promotions.repository"
import { CreatePromotionInput, UpdatePromotionInput } from "../types/promotions.types"

export const createPromotion = async (data: CreatePromotionInput) => {
  const existing = await PromoRepo.findValidPromoByCode(data.code)
  if (existing) {
    throw new Error("Promo code already exists")
  }

  return PromoRepo.createPromotion(data)
}

export const getPromotions = async () => {
  return PromoRepo.getPromotions()
}

export const getPromotion = async (id: number) => {
  const promo = await PromoRepo.getPromotionById(id)
  if (!promo) throw new Error("Promotion not found")
  return promo
}

export const updatePromotion = async (id: number, data: UpdatePromotionInput) => {
  const promo = await PromoRepo.getPromotionById(id)
  if (!promo) throw new Error("Promotion not found")

  return PromoRepo.updatePromotion(id, data)
}

export const deletePromotion = async (id: number) => {
  const promo = await PromoRepo.getPromotionById(id)
  if (!promo) throw new Error("Promotion not found")

  return PromoRepo.deletePromotion(id)
}

export const updateStatus = async (id: number, status: "active" | "inactive" | "expired") => {
  const promo = await PromoRepo.getPromotionById(id)
  if (!promo) throw new Error("Promotion not found")

  return PromoRepo.updateStatus(id, status)
}

export const validatePromo = async (code: string, cartTotal: number) => {
  const promo = await PromoRepo.findValidPromoByCode(code)

  if (!promo) {
    throw new Error("Invalid or expired promo code")
  }

  if (promo.min_order_value != null && cartTotal < Number(promo.min_order_value)) {
    throw new Error(`Minimum order value is ${promo.min_order_value}`)
  }

  if (promo.usage_limit && promo.usage_count >= promo.usage_limit) {
    throw new Error("Promo usage limit reached")
  }

  let discount = 0

  if (promo.type === "percentage") {
    discount = (cartTotal * Number(promo.value)) / 100
  }

  if (promo.type === "fixed") {
    discount = Number(promo.value)
  }

  const finalAmount = Math.max(cartTotal - discount, 0)

  return {
    valid: true,
    discount,
    finalAmount,
    promo,
  }
}
