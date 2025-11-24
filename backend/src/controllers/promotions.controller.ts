import { Request, Response, NextFunction } from "express"
import * as PromoService from "../services/promotions.service"

export const createPromotion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await PromoService.createPromotion(req.body)
    res.status(201).json({ success: true, data: result })
  } catch (error) {
    next(error)
  }
}
