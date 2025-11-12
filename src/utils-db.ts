import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// -------------------- TYPES --------------------

export type Item = {
  id: string;
  name: string;
  desc: string;
  cost: number;
  category: string;
  subcategory?: string;
  isVeg: boolean;
  ingredients: string[];
  addons: string[];
};

// -------------------- ERROR HANDLER --------------------

export const handlePrismaError = (err: any): string => {
  if (err.code === "P2002") return `Duplicate record: ${err.meta?.target}`;
  if (err.code === "P2025") return `Record not found`;
  if (err.message) return err.message;
  return "Unknown error occurred";
};

// -------------------- GET FUNCTIONS --------------------

export const getCategories = async () => {
  const categories = await prisma.category.findMany({
    include: { subcategories: true },
  });
  return categories.map((c) => ({
    id: c.id,
    name: c.name,
    subcategories: c.subcategories.map((s) => ({
      id: s.id,
      name: s.name,
    })),
  }));
};

export const getAllItems = async (): Promise<Item[]> => {
  const items = await prisma.item.findMany({
    include: {
      category: true,
      subcategory: true,
      ingredients: { include: { ingredient: true } },
      addons: { include: { addon: true } },
    },
  });

  return items.map((item) => ({
    id: item.id.toString(),
    name: item.name,
    desc: item.description ?? "",
    cost: Number(item.cost),
    category: item.category?.name || "",
    subcategory: item.subcategory?.name,
    isVeg: item.isVeg,
    ingredients: item.ingredients.map((i) => i.ingredient.name),
    addons: item.addons.map((a) => a.addon.name),
  }));
};

export const getItems = getAllItems;

export const getItemById = async (id: string): Promise<Item | undefined> => {
  const item = await prisma.item.findUnique({
    where: { id: Number(id) },
    include: {
      category: true,
      subcategory: true,
      ingredients: { include: { ingredient: true } },
      addons: { include: { addon: true } },
    },
  });
  if (!item) return undefined;

  return {
    id: item.id.toString(),
    name: item.name,
    desc: item.description ?? "",
    cost: Number(item.cost),
    category: item.category?.name || "",
    subcategory: item.subcategory?.name,
    isVeg: item.isVeg,
    ingredients: item.ingredients.map((i) => i.ingredient.name),
    addons: item.addons.map((a) => a.addon.name),
  };
};

export const getItemsByCategory = async (category: string): Promise<Item[]> => {
  const cat = await prisma.category.findUnique({ where: { name: category } });
  if (!cat) return [];

  const items = await prisma.item.findMany({
    where: { categoryId: cat.id },
    include: {
      category: true,
      subcategory: true,
      ingredients: { include: { ingredient: true } },
      addons: { include: { addon: true } },
    },
  });

  return items.map((item) => ({
    id: item.id.toString(),
    name: item.name,
    desc: item.description ?? "",
    cost: Number(item.cost),
    category: item.category?.name || "",
    subcategory: item.subcategory?.name,
    isVeg: item.isVeg,
    ingredients: item.ingredients.map((i) => i.ingredient.name),
    addons: item.addons.map((a) => a.addon.name),
  }));
};

export const getItemsBySubcategory = async (
  category: string,
  subcategory: string
): Promise<Item[]> => {
  const cat = await prisma.category.findUnique({ where: { name: category } });
  if (!cat) return [];

  const sub = await prisma.subcategory.findUnique({
    where: { name_categoryId: { name: subcategory, categoryId: cat.id } },
  });
  if (!sub) return [];

  const items = await prisma.item.findMany({
    where: { subcategoryId: sub.id },
    include: {
      category: true,
      subcategory: true,
      ingredients: { include: { ingredient: true } },
      addons: { include: { addon: true } },
    },
  });

  return items.map((item) => ({
    id: item.id.toString(),
    name: item.name,
    desc: item.description ?? "",
    cost: Number(item.cost),
    category: item.category?.name || "",
    subcategory: item.subcategory?.name,
    isVeg: item.isVeg,
    ingredients: item.ingredients.map((i) => i.ingredient.name),
    addons: item.addons.map((a) => a.addon.name),
  }));
};

export const getIngredients = async (): Promise<string[]> => {
  const ingredients = await prisma.ingredient.findMany();
  return ingredients.map((i) => i.name);
};

export const getAddons = async (): Promise<string[]> => {
  const addons = await prisma.addon.findMany();
  return addons.map((a) => a.name);
};

// -------------------- ADD FUNCTIONS --------------------

export const addCategory = async (category: string): Promise<void> => {
  await prisma.category.upsert({
    where: { name: category },
    update: {},
    create: { name: category },
  });
};

export const addSubcategory = async (
  category: string,
  subcategory: string
): Promise<void> => {
  const cat = await prisma.category.upsert({
    where: { name: category },
    update: {},
    create: { name: category },
  });
  await prisma.subcategory.upsert({
    where: { name_categoryId: { name: subcategory, categoryId: cat.id } },
    update: {},
    create: { name: subcategory, categoryId: cat.id },
  });
};

export const addItem = async (item: Item): Promise<void> => {
  const cat = await prisma.category.upsert({
    where: { name: item.category },
    update: {},
    create: { name: item.category },
  });

  const subcat = item.subcategory
    ? await prisma.subcategory.upsert({
        where: { name_categoryId: { name: item.subcategory, categoryId: cat.id } },
        update: {},
        create: { name: item.subcategory, categoryId: cat.id },
      })
    : null;

  const newItem = await prisma.item.create({
    data: {
      name: item.name,
      description: item.desc,
      cost: item.cost,
      isVeg: item.isVeg,
      categoryId: cat.id,
      subcategoryId: subcat?.id || null,
    },
  });

  for (const ing of item.ingredients) {
    const ingredient = await prisma.ingredient.upsert({
      where: { name: ing },
      update: {},
      create: { name: ing },
    });
    await prisma.itemIngredient.create({
      data: { itemId: newItem.id, ingredientId: ingredient.id },
    });
  }

  for (const addon of item.addons) {
    const addonRec = await prisma.addon.upsert({
      where: { name: addon },
      update: {},
      create: { name: addon },
    });
    await prisma.itemAddon.create({
      data: { itemId: newItem.id, addonId: addonRec.id },
    });
  }
};

export const addIngredient = async (ingredient: string): Promise<void> => {
  await prisma.ingredient.upsert({
    where: { name: ingredient },
    update: {},
    create: { name: ingredient },
  });
};

export const addAddon = async (addon: string): Promise<void> => {
  await prisma.addon.upsert({
    where: { name: addon },
    update: {},
    create: { name: addon },
  });
};

// -------------------- DELETE FUNCTIONS --------------------

export const deleteCategory = async (category: string, cascade = false): Promise<boolean> => {
  const cat = await prisma.category.findUnique({
    where: { name: category },
    include: { subcategories: true, items: true },
  });

  if (!cat) return false;

  if (cascade) {
    await prisma.$transaction(async (tx) => {
      const items = await tx.item.findMany({ where: { categoryId: cat.id } });
      const itemIds = items.map((i) => i.id);

      await tx.itemIngredient.deleteMany({ where: { itemId: { in: itemIds } } });
      await tx.itemAddon.deleteMany({ where: { itemId: { in: itemIds } } });
      await tx.item.deleteMany({ where: { id: { in: itemIds } } });
      await tx.subcategory.deleteMany({ where: { categoryId: cat.id } });
      await tx.category.delete({ where: { id: cat.id } });
    });
    return true;
  }

  if (cat.items.length === 0 && cat.subcategories.length > 0) {
    await prisma.$transaction(async (tx) => {
      await tx.subcategory.deleteMany({ where: { categoryId: cat.id } });
      await tx.category.delete({ where: { id: cat.id } });
    });
    return true;
  }

  if (cat.items.length > 0 || cat.subcategories.length > 0) {
    throw new Error(
      `Category "${category}" still has ${cat.items.length} items and ${cat.subcategories.length} subcategories. Use ?action=cascade or move them.`
    );
  }

  await prisma.category.delete({ where: { id: cat.id } });
  return true;
};


export const deleteSubcategory = async (
  category: string,
  subcategory: string,
  cascade = false
): Promise<boolean> => {
  const cat = await prisma.category.findUnique({ where: { name: category } });
  if (!cat) return false;

  const sub = await prisma.subcategory.findUnique({
    where: { name_categoryId: { name: subcategory, categoryId: cat.id } },
  });
  if (!sub) return false;

  const items = await prisma.item.findMany({ where: { subcategoryId: sub.id } });
  if (items.length > 0 && !cascade)
    throw new Error(`Subcategory "${subcategory}" has ${items.length} items. Use cascade=true to delete them.`);

  await prisma.$transaction(async (tx) => {
    if (cascade) {
      const itemIds = items.map((i) => i.id);
      await tx.itemIngredient.deleteMany({ where: { itemId: { in: itemIds } } });
      await tx.itemAddon.deleteMany({ where: { itemId: { in: itemIds } } });
      await tx.item.deleteMany({ where: { subcategoryId: sub.id } });
    }
    await tx.subcategory.delete({ where: { id: sub.id } });
  });
  return true;
};

export const deleteItemById = async (id: string): Promise<boolean> => {
  const itemId = Number(id);
  const existing = await prisma.item.findUnique({ where: { id: itemId } });
  if (!existing) return false;

  await prisma.$transaction([
    prisma.itemIngredient.deleteMany({ where: { itemId } }),
    prisma.itemAddon.deleteMany({ where: { itemId } }),
    prisma.item.delete({ where: { id: itemId } }),
  ]);
  return true;
};

export const deleteAddon = async (addon: string): Promise<boolean> => {
  const existing = await prisma.addon.findUnique({ where: { name: addon } });
  if (!existing) return false;

  await prisma.$transaction([
    prisma.itemAddon.deleteMany({ where: { addonId: existing.id } }),
    prisma.addon.delete({ where: { id: existing.id } }),
  ]);
  return true;
};

export const deleteIngredient = async (ingredient: string): Promise<boolean> => {
  const existing = await prisma.ingredient.findUnique({
    where: { name: ingredient },
  });
  if (!existing) return false;

  await prisma.$transaction([
    prisma.itemIngredient.deleteMany({ where: { ingredientId: existing.id } }),
    prisma.ingredient.delete({ where: { id: existing.id } }),
  ]);
  return true;
};

// -------------------- UPDATE FUNCTIONS --------------------

export const updateItemById = async (
  id: string,
  updatedFields: Partial<Item>
): Promise<boolean> => {
  const itemId = Number(id);
  const existing = await prisma.item.findUnique({ where: { id: itemId } });
  if (!existing) return false;

  await prisma.$transaction(async (tx) => {
    await tx.item.update({
      where: { id: itemId },
      data: {
        name: updatedFields.name,
        description: updatedFields.desc,
        cost: updatedFields.cost,
        isVeg: updatedFields.isVeg,
      },
    });

    if (updatedFields.ingredients) {
      await tx.itemIngredient.deleteMany({ where: { itemId } });
      for (const ing of updatedFields.ingredients) {
        const ingredient = await tx.ingredient.upsert({
          where: { name: ing },
          update: {},
          create: { name: ing },
        });
        await tx.itemIngredient.create({
          data: { itemId, ingredientId: ingredient.id },
        });
      }
    }

    if (updatedFields.addons) {
      await tx.itemAddon.deleteMany({ where: { itemId } });
      for (const addon of updatedFields.addons) {
        const addonRec = await tx.addon.upsert({
          where: { name: addon },
          update: {},
          create: { name: addon },
        });
        await tx.itemAddon.create({
          data: { itemId, addonId: addonRec.id },
        });
      }
    }
  });

  return true;
};

export const updateCategoryName = async (oldCategory: string, newCategory: string) => {
  const existing = await prisma.category.findUnique({ where: { name: newCategory } });
  if (existing) throw new Error(`Category "${newCategory}" already exists.`);
  const cat = await prisma.category.findUnique({ where: { name: oldCategory } });
  if (!cat) throw new Error(`Category "${oldCategory}" not found.`);
  await prisma.category.update({ where: { id: cat.id }, data: { name: newCategory } });
  return true;
};

export const updateSubcategoryName = async (
  category: string,
  oldSubcategory: string,
  newSubcategory: string
): Promise<boolean> => {
  const cat = await prisma.category.findUnique({ where: { name: category } });
  if (!cat) return false;
  const sub = await prisma.subcategory.findUnique({
    where: { name_categoryId: { name: oldSubcategory, categoryId: cat.id } },
  });
  if (!sub) return false;
  await prisma.subcategory.update({
    where: { id: sub.id },
    data: { name: newSubcategory },
  });
  return true;
};

export const updateItemCategory = async (
  id: string,
  newCategory: string
): Promise<boolean> => {
  const cat = await prisma.category.upsert({
    where: { name: newCategory },
    update: {},
    create: { name: newCategory },
  });
  await prisma.item.update({
    where: { id: Number(id) },
    data: { categoryId: cat.id },
  });
  return true;
};

export const updateItemSubcategory = async (
  id: string,
  newSubcategory: string
): Promise<boolean> => {
  const item = await prisma.item.findUnique({
    where: { id: Number(id) },
    include: { category: true },
  });
  if (!item || !item.category) return false;

  const subcat = await prisma.subcategory.upsert({
    where: {
      name_categoryId: { name: newSubcategory, categoryId: item.category.id },
    },
    update: {},
    create: { name: newSubcategory, categoryId: item.category.id },
  });

  await prisma.item.update({
    where: { id: Number(id) },
    data: { subcategoryId: subcat.id },
  });

  return true;
};

export const updateIngredientName = async (
  oldName: string,
  newName: string
): Promise<boolean> => {
  const ingredient = await prisma.ingredient.findUnique({
    where: { name: oldName },
  });
  if (!ingredient) return false;

  await prisma.ingredient.update({
    where: { id: ingredient.id },
    data: { name: newName },
  });
  return true;
};

export const updateAddonName = async (
  oldName: string,
  newName: string
): Promise<boolean> => {
  const addon = await prisma.addon.findUnique({ where: { name: oldName } });
  if (!addon) return false;

  await prisma.addon.update({
    where: { id: addon.id },
    data: { name: newName },
  });
  return true;
};
