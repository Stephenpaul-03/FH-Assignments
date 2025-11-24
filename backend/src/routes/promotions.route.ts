import { Router } from "express"
import { createPromotion } from "../controllers/promotions.controller"

const router = Router()

router.post("/", createPromotion)

export default router
