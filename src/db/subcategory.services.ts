import {
  deleteItemsCompletely,
  ensureCategory,
  ensureSubcategory,
  prisma,
} from "./dbUtils";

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
  } catch (err) {
    console.error(`Error adding subcategory "${subcategory}" under "${category}":`, err);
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
      console.warn(`Category "${category}" not found`);
      return false;
    }

    const sub = await prisma.subcategory.findUnique({
      where: { name_categoryId: { name: subcategory, categoryId: cat.id } },
    });
    if (!sub) {
      console.warn(`Subcategory "${subcategory}" not found under category "${category}"`);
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

    return true;
  } catch (err) {
    console.error(
      `Error deleting subcategory "${subcategory}" under "${category}":`,
      err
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
      console.warn(`Category "${category}" not found`);
      return false;
    }

    const sub = await prisma.subcategory.findUnique({
      where: { name_categoryId: { name: oldSubcategory, categoryId: cat.id } },
    });
    if (!sub) {
      console.warn(
        `Subcategory "${oldSubcategory}" not found under category "${category}"`
      );
      return false;
    }

    await prisma.subcategory.update({
      where: { id: sub.id },
      data: { name: newSubcategory },
    });

    return true;
  } catch (err) {
    console.error(
      `Error updating subcategory "${oldSubcategory}" to "${newSubcategory}" under "${category}":`,
      err
    );
    return false;
  }
};
