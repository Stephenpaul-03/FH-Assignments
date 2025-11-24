import * as PromoRepo from "../repositories/promotions.repository"

export const createPromotion = async (data: any) => {
  return PromoRepo.createPromotion(data)
}
