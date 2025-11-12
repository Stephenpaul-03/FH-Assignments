import {
  deleteItemsCompletely,
  ensureCategory,
  ensureSubcategory,
  prisma,
} from "./dbUtils";
import { dbLogger } from "../utils/logger"; // adjust path if needed

export const addSubcategory = async (
  category: string,
  subcategory: string
): Promise<void> => {
  try {
    if (!category || !subcategory) {
      throw new Error("Both category and subcategory names must be provided");
    }

    const cat = await ensureCategory(category);
    await ensureSubcategory(cat.id, subcategory);

    dbLogger.info(
      `Subcategory "${subcategory}" added successfully under category "${category}"`
    );
  } catch (err) {
    dbLogger.error(
      `Error adding subcategory "${subcategory}" under "${category}":`,
      { error: err }
    );
    throw new Error("Failed to add subcategory");
  }
};

export const deleteSubcategory = async (
  category: string,
  subcategory: string,
  cascade = false
): Promise<boolean> => {
  try {
    if (!category || !subcategory) {
      throw new Error("Both category and subcategory names must be provided");
    }

    const cat = await prisma.category.findUnique({ where: { name: category } });
    if (!cat) {
      dbLogger.warn(`Category "${category}" not found`);
      return false;
    }

    const sub = await prisma.subcategory.findUnique({
      where: { name_categoryId: { name: subcategory, categoryId: cat.id } },
    });
    if (!sub) {
      dbLogger.warn(
        `Subcategory "${subcategory}" not found under category "${category}"`
      );
      return false;
    }

    const items = await prisma.item.findMany({
      where: { subcategoryId: sub.id },
    });

    if (items.length > 0 && !cascade) {
      throw new Error(
        `Subcategory "${subcategory}" has ${items.length} items. Use cascade=true to delete them.`
      );
    }

    await prisma.$transaction(async (tx) => {
      if (cascade && items.length > 0) {
        const itemIds = items.map((i) => i.id);
        await deleteItemsCompletely(tx, itemIds);
      }
      await tx.subcategory.delete({ where: { id: sub.id } });
    });

    dbLogger.info(
      `Subcategory "${subcategory}" deleted under category "${category}"${
        cascade ? " with cascade" : ""
      }`
    );
    return true;
  } catch (err) {
    dbLogger.error(
      `Error deleting subcategory "${subcategory}" under "${category}":`,
      { error: err }
    );
    return false;
  }
};

export const updateSubcategoryName = async (
  category: string,
  oldSubcategory: string,
  newSubcategory: string
): Promise<boolean> => {
  try {
    if (!category || !oldSubcategory || !newSubcategory) {
      throw new Error(
        "Category, old subcategory, and new subcategory names must all be provided"
      );
    }

    const cat = await prisma.category.findUnique({ where: { name: category } });
    if (!cat) {
      dbLogger.warn(`Category "${category}" not found`);
      return false;
    }

    const sub = await prisma.subcategory.findUnique({
      where: { name_categoryId: { name: oldSubcategory, categoryId: cat.id } },
    });
    if (!sub) {
      dbLogger.warn(
        `Subcategory "${oldSubcategory}" not found under category "${category}"`
      );
      return false;
    }

    await prisma.subcategory.update({
      where: { id: sub.id },
      data: { name: newSubcategory },
    });

    dbLogger.info(
      `Subcategory "${oldSubcategory}" renamed to "${newSubcategory}" under category "${category}"`
    );
    return true;
  } catch (err) {
    dbLogger.error(
      `Error updating subcategory "${oldSubcategory}" to "${newSubcategory}" under "${category}":`,
      { error: err }
    );
    return false;
  }
};
