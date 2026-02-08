import { Router } from "express";

import {
  createPromotion,
  getPromotions,
  getPromotion,
  updatePromotion,
  deletePromotion,
  validatePromo,
  updateStatus,
} from "../controllers";

import { validateRequest } from "../middlewares/validateRequest";

import {
  createPromotionSchema,
  updatePromotionSchema,
  validatePromoSchema,
  updateStatusSchema,
} from "../utils/validator";

import { apiLogger } from "../utils/logger";

const router = Router();

router.use((req, _res, next) => {
  apiLogger.debug(`INCOMING ${req.method} ${req.originalUrl}`);
  next();
});

router.post("/", validateRequest(createPromotionSchema), createPromotion);
router.get("/", getPromotions);
router.patch("/:id/status", validateRequest(updateStatusSchema), updateStatus);
router.get("/:id", getPromotion);
router.put("/:id", validateRequest(updatePromotionSchema), updatePromotion);
router.delete("/:id", deletePromotion);
router.post(
  "/validate",
  validateRequest(validatePromoSchema, { promoUsage: true }),
  validatePromo
);


export default router;
