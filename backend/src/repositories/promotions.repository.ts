import { prisma } from "../db"

export const createPromotion = async (data: any) => {
  return prisma.promotion.create({ data })
}
