import { Request, Response, NextFunction } from "express"
import * as PromoService from "../services/promotions.service"

export const createPromotion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await PromoService.createPromotion(req.body)
    return res.status(201).json({
      success: true,
      message: "Promotion created successfully",
      data: result,
    })
  } catch (err) {
    next(err)
  }
}

export const getPromotions = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await PromoService.getPromotions()
    return res.json({ success: true, data: result })
  } catch (err) {
    next(err)
  }
}

export const getPromotion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    const result = await PromoService.getPromotion(id)
    return res.json({ success: true, data: result })
  } catch (err) {
    next(err)
  }
}

export const updatePromotion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    const result = await PromoService.updatePromotion(id, req.body)
    return res.json({
      success: true,
      message: "Promotion updated successfully",
      data: result,
    })
  } catch (err) {
    next(err)
  }
}

export const deletePromotion = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    const result = await PromoService.deletePromotion(id)
    return res.json({
      success: true,
      message: "Promotion deleted successfully",
      data: result,
    })
  } catch (err) {
    next(err)
  }
}

export const updateStatus = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id)
    const { status } = req.body

    const result = await PromoService.updateStatus(id, status)

    return res.json({
      success: true,
      message: "Promotion status updated",
      data: result
    })
  } catch (err) {
    next(err)
  }
}

export const validatePromo = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { code, cart_total } = req.body
    const result = await PromoService.validatePromo(code, cart_total)
    return res.json({ success: true, data: result })
  } catch (err) {
    next(err)
  }
}
