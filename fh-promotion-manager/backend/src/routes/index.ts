import { Router } from "express"
import promotionsRouter from "./promotions.route"

const router = Router()

router.use("/promotions", promotionsRouter)

export default router
