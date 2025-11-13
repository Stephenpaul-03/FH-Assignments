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

const router = express.Router();

/**
 * GET /api/addons
 * Fetch all addons
 */
router.get("/", async (req: Request, res: Response) => {
  try {
    const addons = await getAddons();
    apiLogger.info(`Fetched ${addons.length} addons`);
    res.status(200).json({ success: true, data: addons });
  } catch (err) {
    apiLogger.error("Error fetching addons:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to fetch addons",
      details: (err as Error).message,
    });
  }
});

/**
 * POST /api/addons
 * Create a new addon
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    const parsed = createAddonSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid addon data",
        details: parsed.error.flatten(),
      });
    }

    const { name } = parsed.data;

    await addAddon(name);
    apiLogger.info(`Addon "${name}" created successfully`);
    res.status(201).json({
      success: true,
      message: `Addon "${name}" created successfully`,
    });
  } catch (err) {
    apiLogger.error("Error creating addon:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to create addon",
      details: (err as Error).message,
    });
  }
});

/**
 * PUT /api/addons
 * Rename an addon
 */
router.put("/", async (req: Request, res: Response) => {
  try {
    const parsed = updateAddonSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid rename data",
        details: parsed.error.flatten(),
      });
    }

    const { oldName, newName } = parsed.data;

    const success = await updateAddonName(oldName, newName);
    if (!success) {
      apiLogger.warn(`Addon "${oldName}" not found for rename`);
      return res.status(404).json({
        success: false,
        error: `Addon "${oldName}" not found`,
      });
    }

    apiLogger.info(`Addon renamed from "${oldName}" to "${newName}"`);
    res.status(200).json({
      success: true,
      message: `Addon "${oldName}" renamed to "${newName}"`,
    });
  } catch (err) {
    apiLogger.error("Error updating addon name:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to rename addon",
      details: (err as Error).message,
    });
  }
});

/**
 * DELETE /api/addons/:name
 * Delete an addon
 */
router.delete("/:name", async (req: Request, res: Response) => {
  try {
    const parsed = deleteAddonSchema.safeParse(req.params);

    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: "Invalid addon name",
        details: parsed.error.flatten(),
      });
    }

    const { name } = parsed.data;

    const success = await deleteAddon(name);
    if (!success) {
      apiLogger.warn(`Attempted to delete non-existent addon "${name}"`);
      return res.status(404).json({
        success: false,
        error: `Addon "${name}" not found`,
      });
    }

    apiLogger.info(`Addon "${name}" deleted successfully`);
    res.status(200).json({
      success: true,
      message: `Addon "${name}" deleted successfully`,
    });
  } catch (err) {
    apiLogger.error("Error deleting addon:", { error: err });
    res.status(500).json({
      success: false,
      error: "Failed to delete addon",
      details: (err as Error).message,
    });
  }
});

/**
 * Global error handler for this route
 */
router.use((err: any, req: Request, res: Response) => {
  apiLogger.error("Unhandled addon route error:", { error: err });
  res.status(500).json({
    success: false,
    error: "Internal server error in addon route",
    details: (err as Error).message,
  });
});

export default router;
