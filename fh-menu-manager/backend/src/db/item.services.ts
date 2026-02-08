import {
  Item,
  ensureCategory,
  ensureSubcategory,
  prisma,
  linkIngredientsToItem,
  linkAddonsToItem,
  deleteItemRelations,
  fullItemInclude,
  mapItemRecord,
  NewItem,
} from "./dbUtils";
import { dbLogger } from "../utils/logger";

export const addItem = async (item: NewItem): Promise<void> => {
  try {
    if (!item) {
      throw new Error("Item must include at least a name and category");
    }

    if (!item.name || !item.category) {
      throw new Error("Item must include at least a name and category");
    }

    const cat = await ensureCategory(item.category);
    const subcat = item.subcategory
      ? await ensureSubcategory(cat.id, item.subcategory)
      : null;

    const newItem = await prisma.item.create({
      data: {
        name: item.name,
        description: item.desc ?? "",
        cost: item.cost ?? 0,
        isVeg: item.isVeg ?? false,
        categoryId: cat.id,
        subcategoryId: subcat?.id || null,
      },
    });

    await prisma.$transaction(async (tx) => {
      if (Array.isArray(item.ingredients) && item.ingredients.length > 0) {
        await linkIngredientsToItem(tx, newItem.id, item.ingredients);
      }
      if (Array.isArray(item.addons) && item.addons.length > 0) {
        await linkAddonsToItem(tx, newItem.id, item.addons);
      }
    });

    dbLogger.info(`Item added successfully: ${item.name}`);
  } catch (err) {
    dbLogger.error(`Error adding item "${item?.name}":`, { error: err });
    throw new Error("Failed to add item");
  }
};

export const deleteItemById = async (id: string): Promise<boolean> => {
  try {
    const itemId = Number(id);
    if (isNaN(itemId)) throw new Error("Invalid item ID");

    const existing = await prisma.item.findUnique({ where: { id: itemId } });
    if (!existing) {
      dbLogger.warn(`Attempted to delete non-existent item ID: ${id}`);
      return false;
    }

    await prisma.$transaction(async (tx) => {
      await deleteItemRelations(tx, [itemId]);
      await tx.item.delete({ where: { id: itemId } });
    });

    dbLogger.info(`Item deleted successfully (ID: ${id})`);
    return true;
  } catch (err) {
    dbLogger.error(`Error deleting item ID ${id}:`, { error: err });
    return false;
  }
};

export const getAllItems = async (): Promise<Item[]> => {
  try {
    const items = await prisma.item.findMany({ include: fullItemInclude });
    dbLogger.debug(`Fetched ${items.length} items from database`);
    return items.map(mapItemRecord);
  } catch (err) {
    dbLogger.error("Error fetching all items:", { error: err });
    return [];
  }
};

export const getItemById = async (id: string): Promise<Item | undefined> => {
  try {
    const itemId = Number(id);
    if (isNaN(itemId)) throw new Error("Invalid item ID");

    const item = await prisma.item.findUnique({
      where: { id: itemId },
      include: fullItemInclude,
    });

    if (!item) {
      dbLogger.warn(`Item with ID ${id} not found`);
    } else {
      dbLogger.debug(`Fetched item by ID: ${id}`);
    }

    return item ? mapItemRecord(item) : undefined;
  } catch (err) {
    dbLogger.error(`Error fetching item by ID ${id}:`, { error: err });
    return undefined;
  }
};

export const getItemsByCategory = async (category: string): Promise<Item[]> => {
  try {
    if (!category) throw new Error("Category name is required");

    const cat = await prisma.category.findUnique({ where: { name: category } });
    if (!cat) {
      dbLogger.warn(`Category "${category}" not found while fetching items`);
      return [];
    }

    const items = await prisma.item.findMany({
      where: { categoryId: cat.id },
      include: fullItemInclude,
    });

    dbLogger.debug(
      `Fetched ${items.length} items for category "${category}"`
    );
    return items.map(mapItemRecord);
  } catch (err) {
    dbLogger.error(`Error fetching items for category "${category}":`, {
      error: err,
    });
    return [];
  }
};

export const getItemsBySubcategory = async (
  category: string,
  subcategory: string
): Promise<Item[]> => {
  try {
    if (!category || !subcategory) {
      throw new Error("Both category and subcategory are required");
    }

    const cat = await prisma.category.findUnique({ where: { name: category } });
    if (!cat) {
      dbLogger.warn(`Category "${category}" not found for subcategory fetch`);
      return [];
    }

    const sub = await prisma.subcategory.findUnique({
      where: { name_categoryId: { name: subcategory, categoryId: cat.id } },
    });
    if (!sub) {
      dbLogger.warn(
        `Subcategory "${subcategory}" not found under category "${category}"`
      );
      return [];
    }

    const items = await prisma.item.findMany({
      where: { subcategoryId: sub.id },
      include: fullItemInclude,
    });

    dbLogger.debug(
      `Fetched ${items.length} items for category "${category}" and subcategory "${subcategory}"`
    );
    return items.map(mapItemRecord);
  } catch (err) {
    dbLogger.error(
      `Error fetching items for category "${category}" and subcategory "${subcategory}":`,
      { error: err }
    );
    return [];
  }
};

export const updateItemById = async (
  id: string,
  updatedFields: Partial<Item>
): Promise<boolean> => {
  try {
    const itemId = Number(id);
    if (isNaN(itemId)) throw new Error("Invalid item ID");

    const existing = await prisma.item.findUnique({ where: { id: itemId } });
    if (!existing) {
      dbLogger.warn(`Attempted to update non-existent item ID: ${id}`);
      return false;
    }

    await prisma.$transaction(async (tx) => {
      await tx.item.update({
        where: { id: itemId },
        data: {
          name: updatedFields.name ?? existing.name,
          description: updatedFields.desc ?? existing.description,
          cost: updatedFields.cost ?? existing.cost,
          isVeg:
            updatedFields.isVeg !== undefined
              ? updatedFields.isVeg
              : existing.isVeg,
        },
      });

      if (Array.isArray(updatedFields.ingredients)) {
        await tx.itemIngredient.deleteMany({ where: { itemId } });
        if (updatedFields.ingredients.length > 0) {
          await linkIngredientsToItem(tx, itemId, updatedFields.ingredients);
        }
      }

      if (Array.isArray(updatedFields.addons)) {
        await tx.itemAddon.deleteMany({ where: { itemId } });
        if (updatedFields.addons.length > 0) {
          await linkAddonsToItem(tx, itemId, updatedFields.addons);
        }
      }
    });

    dbLogger.info(`Item ID ${id} updated successfully`);
    return true;
  } catch (err) {
    dbLogger.error(`Error updating item ID ${id}:`, { error: err });
    return false;
  }
};

export const updateItemCategory = async (
  id: string,
  newCategory: string
): Promise<boolean> => {
  try {
    const itemId = Number(id);
    if (isNaN(itemId)) throw new Error("Invalid item ID");

    const cat = await ensureCategory(newCategory);
    await prisma.item.update({
      where: { id: itemId },
      data: { categoryId: cat.id },
    });

    dbLogger.info(`Updated item ID ${id} category to "${newCategory}"`);
    return true;
  } catch (err) {
    dbLogger.error(
      `Error updating item ${id} category to "${newCategory}":`,
      { error: err }
    );
    return false;
  }
};

export const updateItemSubcategory = async (
  id: string,
  newSubcategory: string
): Promise<boolean> => {
  try {
    const itemId = Number(id);
    if (isNaN(itemId)) throw new Error("Invalid item ID");

    const item = await prisma.item.findUnique({
      where: { id: itemId },
      include: { category: true },
    });
    if (!item || !item.category) {
      dbLogger.warn(`Item ID ${id} not found for subcategory update`);
      return false;
    }

    const subcat = await ensureSubcategory(item.category.id, newSubcategory);
    await prisma.item.update({
      where: { id: itemId },
      data: { subcategoryId: subcat.id },
    });

    dbLogger.info(
      `Updated item ID ${id} subcategory to "${newSubcategory}"`
    );
    return true;
  } catch (err) {
    dbLogger.error(
      `Error updating subcategory for item ${id} to "${newSubcategory}":`,
      { error: err }
    );
    return false;
  }
};
