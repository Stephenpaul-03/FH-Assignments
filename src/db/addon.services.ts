import { ensureEntity, prisma } from "./dbUtils";

export const addAddon = async (addon: string): Promise<void> => {
  try {
    if (!addon || typeof addon !== "string") {
      throw new Error("Invalid addon name provided");
    }

    await ensureEntity("addon", addon);
  } catch (err) {
    console.error(`Error adding addon "${addon}":`, err);
    throw new Error("Failed to add addon");
  }
};

export const deleteAddon = async (addon: string): Promise<boolean> => {
  try {
    if (!addon || typeof addon !== "string") {
      throw new Error("Invalid addon name provided");
    }

    const existing = await prisma.addon.findUnique({ where: { name: addon } });
    if (!existing) return false;

    await prisma.$transaction(async (tx) => {
      await tx.itemAddon.deleteMany({ where: { addonId: existing.id } });
      await tx.addon.delete({ where: { id: existing.id } });
    });

    return true;
  } catch (err) {
    console.error(`Error deleting addon "${addon}":`, err);
    return false;
  }
};

export const getAddons = async (): Promise<string[]> => {
  try {
    const addons = await prisma.addon.findMany();
    return addons.map((a) => a.name);
  } catch (err) {
    console.error("Error fetching addons:", err);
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
    if (!addon) return false;

    await prisma.addon.update({
      where: { id: addon.id },
      data: { name: newName },
    });

    return true;
  } catch (err) {
    console.error(`Error updating addon name from "${oldName}" to "${newName}":`, err);
    return false;
  }
};
