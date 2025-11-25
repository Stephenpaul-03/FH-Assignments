import { Router } from "express";

import {
  createPromotion,
  getPromotions,
  getPromotion,
  updatePromotion,
  deletePromotion,
  validatePromo,
  updateStatus,
} from "../controllers/promotions.controller";

import { validateRequest } from "../middlewares/validateRequest";

import {
  createPromotionSchema,
  updatePromotionSchema,
  validatePromoSchema,
  updateStatusSchema,
} from "../validators/promotions.schema";

const router = Router();
router.post("/", validateRequest(createPromotionSchema), createPromotion);

router.get("/", getPromotions);

router.patch("/:id/status", validateRequest(updateStatusSchema), updateStatus);

router.get("/:id", getPromotion);

router.put("/:id", validateRequest(updatePromotionSchema), updatePromotion);

router.delete("/:id", deletePromotion);

router.post("/validate", validateRequest(validatePromoSchema), validatePromo);

export default router;
