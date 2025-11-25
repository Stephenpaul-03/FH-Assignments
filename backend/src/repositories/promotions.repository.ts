import { prisma } from "../db"
import { CreatePromotionInput, UpdatePromotionInput } from "../types/promotions.types"

export const createPromotion = async (data: CreatePromotionInput) => {
  return prisma.promotion.create({
    data,
  })
}

export const getPromotions = async () => {
  return prisma.promotion.findMany({
    orderBy: { created_at: "desc" },
  })
}

export const getPromotionById = async (id: number) => {
  return prisma.promotion.findUnique({
    where: { id },
  })
}

export const updatePromotion = async (id: number, data: UpdatePromotionInput) => {
  return prisma.promotion.update({
    where: { id },
    data,
  })
}

export const updateStatus = async (id: number, status: "active" | "inactive" | "expired") => {
  return prisma.promotion.update({
    where: { id },
    data: { status }
  })
}

export const deletePromotion = async (id: number) => {
  return prisma.promotion.update({
    where: { id },
    data: {
      deleted_at: new Date(),
      status: "inactive",
    },
  })
}

export const findValidPromoByCode = async (code: string) => {
  return prisma.promotion.findFirst({
    where: {
      code,
      status: "active",
      deleted_at: null,
      start_datetime: { lte: new Date() },
      end_datetime: { gte: new Date() },
    },
  })
}
