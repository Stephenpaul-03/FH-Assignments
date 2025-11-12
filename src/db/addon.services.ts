import { ensureEntity, prisma } from "./dbUtils";
import { dbLogger } from "../utils/logger"; 

export const addAddon = async (addon: string): Promise<void> => {
  try {
    if (!addon || typeof addon !== "string") {
      throw new Error("Invalid addon name provided");
    }

    await ensureEntity("addon", addon);
    dbLogger.info(`Addon added successfully: ${addon}`);
  } catch (err) {
    dbLogger.error(`Error adding addon "${addon}":`, { error: err });
    throw new Error("Failed to add addon");
  }
};

export const deleteAddon = async (addon: string): Promise<boolean> => {
  try {
    if (!addon || typeof addon !== "string") {
      throw new Error("Invalid addon name provided");
    }

    const existing = await prisma.addon.findUnique({ where: { name: addon } });
    if (!existing) {
      dbLogger.warn(`Attempted to delete non-existent addon: ${addon}`);
      return false;
    }

    await prisma.$transaction(async (tx) => {
      await tx.itemAddon.deleteMany({ where: { addonId: existing.id } });
      await tx.addon.delete({ where: { id: existing.id } });
    });

    dbLogger.info(`Addon deleted successfully: ${addon}`);
    return true;
  } catch (err) {
    dbLogger.error(`Error deleting addon "${addon}":`, { error: err });
    return false;
  }
};

export const getAddons = async (): Promise<string[]> => {
  try {
    const addons = await prisma.addon.findMany();
    dbLogger.debug(`Fetched ${addons.length} addons`);
    return addons.map((a) => a.name);
  } catch (err) {
    dbLogger.error("Error fetching addons:", { error: err });
    return [];
  }
};

export const updateAddonName = async (
  oldName: string,
  newName: string
): Promise<boolean> => {
  try {
    if (!oldName || !newName) {
      throw new Error("Both old and new addon names must be provided");
    }

    const addon = await prisma.addon.findUnique({ where: { name: oldName } });
    if (!addon) {
      dbLogger.warn(`Attempted to update non-existent addon: ${oldName}`);
      return false;
    }

    await prisma.addon.update({
      where: { id: addon.id },
      data: { name: newName },
    });

    dbLogger.info(`Addon name updated from "${oldName}" to "${newName}"`);
    return true;
  } catch (err) {
    dbLogger.error(
      `Error updating addon name from "${oldName}" to "${newName}":`,
      { error: err }
    );
    return false;
  }
};
