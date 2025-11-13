import express, { Request, Response, NextFunction } from "express";
import {
  getAddons,
  addAddon,
  deleteAddon,
  updateAddonName,
} from "../db/addon.services";
import { apiLogger } from "../utils/logger";
import {
  createAddonSchema,
  updateAddonSchema,
  deleteAddonSchema,
} from "../zod/api/api.addon.schema";

import { AppError } from "../errors/appError";

const router = express.Router();

/**
 * GET /api/addons
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const addons = await getAddons();

    apiLogger.info(`Fetched ${addons.length} addons`);
    res.json({ success: true, data: addons });
  } catch (err) {
    next(new AppError("ADDON_FETCH_FAILED", err));
  }
});

/**
 * POST /api/addons
 */
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = createAddonSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError("ADDON_INVALID_DATA", parsed.error.flatten());
    }

    const { name } = parsed.data;

    await addAddon(name);

    apiLogger.info(`Addon "${name}" created successfully`);

    res.status(201).json({
      success: true,
      message: `Addon "${name}" created successfully`,
    });
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("ADDON_CREATE_FAILED", err));
  }
});

/**
 * PUT /api/addons
 */
router.put("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = updateAddonSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError("ADDON_INVALID_RENAME_DATA", parsed.error.flatten());
    }

    const { oldName, newName } = parsed.data;

    const success = await updateAddonName(oldName, newName);
    if (!success) {
      throw new AppError("ADDON_NOT_FOUND", { oldName });
    }

    apiLogger.info(`Addon renamed from "${oldName}" to "${newName}"`);

    res.json({
      success: true,
      message: `Addon "${oldName}" renamed to "${newName}"`,
    });
  } catch (err) {
    if (err instanceof AppError) return next(err);
    next(new AppError("ADDON_RENAME_FAILED", err));
  }
});

/**
 * DELETE /api/addons/:name
 */
router.delete(
  "/:name",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = deleteAddonSchema.safeParse(req.params);
      if (!parsed.success) {
        throw new AppError("ADDON_INVALID_NAME", parsed.error.flatten());
      }

      const { name } = parsed.data;

      const success = await deleteAddon(name);
      if (!success) {
        throw new AppError("ADDON_NOT_FOUND", { name });
      }

      apiLogger.info(`Addon "${name}" deleted successfully`);

      res.json({
        success: true,
        message: `Addon "${name}" deleted successfully`,
      });
    } catch (err) {
      if (err instanceof AppError) return next(err);
      next(new AppError("ADDON_DELETE_FAILED", err));
    }
  }
);

export default router;
