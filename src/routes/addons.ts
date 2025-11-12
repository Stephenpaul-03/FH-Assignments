import express, { Request, Response, NextFunction } from "express";
import {
  getAddons,
  addAddon,
  deleteAddon,
  updateAddonName,
} from "../db/addon.services";
import { apiLogger } from "../utils/logger";

const router = express.Router();

/**
 * GET /api/addons
 * Fetch all addons
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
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
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        error: "Addon name is required and must be a valid string",
      });
    }

    await addAddon(name.trim());
    apiLogger.info(`Addon "${name.trim()}" created successfully`);
    res
      .status(201)
      .json({ success: true, message: `Addon "${name}" created successfully` });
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
router.put("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { oldName, newName } = req.body;

    if (
      !oldName ||
      !newName ||
      typeof oldName !== "string" ||
      typeof newName !== "string"
    ) {
      return res.status(400).json({
        success: false,
        error: "Both oldName and newName must be valid strings",
      });
    }

    const success = await updateAddonName(oldName.trim(), newName.trim());
    if (!success) {
      apiLogger.warn(`Addon "${oldName}" not found for rename`);
      return res
        .status(404)
        .json({ success: false, error: `Addon "${oldName}" not found` });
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
 * Delete an addon and clean related item-addon entries
 */
router.delete("/:name", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const name = req.params.name;
    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        error: "Addon name is required and must be a valid string",
      });
    }

    const success = await deleteAddon(name.trim());
    if (!success) {
      apiLogger.warn(`Attempted to delete non-existent addon "${name}"`);
      return res
        .status(404)
        .json({ success: false, error: `Addon "${name}" not found` });
    }

    apiLogger.info(`Addon "${name}" deleted successfully`);
    res
      .status(200)
      .json({ success: true, message: `Addon "${name}" deleted successfully` });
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
router.use((err: any, req: Request, res: Response, next: NextFunction) => {
  apiLogger.error("Unhandled addon route error:", { error: err });
  res.status(500).json({
    success: false,
    error: "Internal server error in addon route",
    details: (err as Error).message,
  });
});

export default router;
