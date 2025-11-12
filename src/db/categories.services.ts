import { deleteItemsCompletely, ensureCategory, prisma } from "./dbUtils";
import { dbLogger } from "../utils/logger";

export const addCategory = async (category: string): Promise<void> => {
  try {
    if (!category || typeof category !== "string") {
      throw new Error("Invalid category name provided");
    }

    await ensureCategory(category);
    dbLogger.info(`Category added successfully: ${category}`);
  } catch (err) {
    dbLogger.error(`Error adding category "${category}":`, { error: err });
    throw new Error("Failed to add category");
  }
};

export const deleteCategory = async (
  category: string,
  cascade = false
): Promise<boolean> => {
  try {
    if (!category || typeof category !== "string") {
      throw new Error("Invalid category name provided");
    }

    const cat = await prisma.category.findUnique({
      where: { name: category },
      include: { subcategories: true, items: true },
    });

    if (!cat) {
      dbLogger.warn(`Category "${category}" not found`);
      return false;
    }

    if (cascade) {
      await prisma.$transaction(async (tx) => {
        const items = await tx.item.findMany({ where: { categoryId: cat.id } });
        const itemIds = items.map((i) => i.id);
        await deleteItemsCompletely(tx, itemIds);
        await tx.subcategory.deleteMany({ where: { categoryId: cat.id } });
        await tx.category.delete({ where: { id: cat.id } });
      });
      dbLogger.info(`Category "${category}" deleted with cascade`);
      return true;
    }

    if (cat.items.length === 0 && cat.subcategories.length > 0) {
      await prisma.$transaction(async (tx) => {
        await tx.subcategory.deleteMany({ where: { categoryId: cat.id } });
        await tx.category.delete({ where: { id: cat.id } });
      });
      dbLogger.info(`Category "${category}" deleted (no items, had subcategories)`);
      return true;
    }

    if (cat.items.length > 0 || cat.subcategories.length > 0) {
      throw new Error(
        `Category "${category}" still has ${cat.items.length} items and ${cat.subcategories.length} subcategories. Use cascade=true or move them first.`
      );
    }

    await prisma.category.delete({ where: { id: cat.id } });
    dbLogger.info(`Category "${category}" deleted successfully`);
    return true;
  } catch (err) {
    dbLogger.error(`Error deleting category "${category}":`, { error: err });
    return false;
  }
};

export const getCategories = async () => {
  try {
    const categories = await prisma.category.findMany({
      include: { subcategories: true },
    });

    dbLogger.debug(`Fetched ${categories.length} categories`);
    return categories.map((c) => ({
      id: c.id,
      name: c.name,
      subcategories: c.subcategories.map((s) => ({
        id: s.id,
        name: s.name,
      })),
    }));
  } catch (err) {
    dbLogger.error("Error fetching categories:", { error: err });
    return [];
  }
};

export const updateCategoryName = async (
  oldCategory: string,
  newCategory: string
): Promise<boolean> => {
  try {
    if (!oldCategory || !newCategory) {
      throw new Error("Both old and new category names must be provided");
    }

    const existing = await prisma.category.findUnique({
      where: { name: newCategory },
    });

    if (existing) {
      throw new Error(`Category "${newCategory}" already exists`);
    }

    const cat = await prisma.category.findUnique({
      where: { name: oldCategory },
    });

    if (!cat) {
      throw new Error(`Category "${oldCategory}" not found`);
    }

    await prisma.category.update({
      where: { id: cat.id },
      data: { name: newCategory },
    });

    dbLogger.info(`Category name updated from "${oldCategory}" to "${newCategory}"`);
    return true;
  } catch (err) {
    dbLogger.error(
      `Error updating category name from "${oldCategory}" to "${newCategory}":`,
      { error: err }
    );
    return false;
  }
};
