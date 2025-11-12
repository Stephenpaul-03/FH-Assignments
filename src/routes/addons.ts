import express, { Request, Response, NextFunction } from "express";
import {
  getAddons,
  addAddon,
  deleteAddon,
  updateAddonName,
} from "../utils-db";

const router = express.Router();

/**
 * GET /api/addons
 * Fetch all addons
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const addons = await getAddons();
    res.status(200).json(addons);
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/addons
 * Create a new addon
 */
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: "Addon name is required" });

    await addAddon(name);
    res.status(201).json({ message: `Addon "${name}" created successfully` });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/addons
 * Rename an addon
 */
router.put("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { oldName, newName } = req.body;

    if (!oldName || !newName)
      return res.status(400).json({ error: "Both oldName and newName are required" });

    const success = await updateAddonName(oldName, newName);
    if (!success) return res.status(404).json({ error: "Addon not found" });

    res.status(200).json({ message: `Addon "${oldName}" renamed to "${newName}"` });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/addons/:name
 * Delete an addon
 * Removes related item-addon entries before deleting addon
 */
router.delete("/:name", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const name = req.params.name;
    const success = await deleteAddon(name);

    if (!success) return res.status(404).json({ error: "Addon not found" });

    res.status(200).json({ message: `Addon "${name}" deleted successfully` });
  } catch (err) {
    next(err);
  }
});

export default router;
