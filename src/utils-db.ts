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

// -------------------- GET FUNCTIONS --------------------

export const getCategories = async (): Promise<Record<string, string[]>> => {
  const categories = await prisma.category.findMany({
    include: { subcategories: true },
  });
  return Object.fromEntries(
    categories.map((c) => [c.name, c.subcategories.map((s) => s.name)])
  );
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

export const getItemsByCategory = async (
  category: string
): Promise<Item[]> => {
  const cat = await prisma.category.findUnique({
    where: { name: category },
  });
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
  const cat = await prisma.category.findUnique({
    where: { name: category },
  });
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

export const deleteCategory = async (category: string): Promise<boolean> => {
  const cat = await prisma.category.findUnique({ where: { name: category } });
  if (!cat) return false;
  await prisma.category.delete({ where: { id: cat.id } });
  return true;
};

export const deleteSubcategory = async (
  category: string,
  subcategory: string
): Promise<boolean> => {
  const cat = await prisma.category.findUnique({ where: { name: category } });
  if (!cat) return false;
  const sub = await prisma.subcategory.findUnique({
    where: { name_categoryId: { name: subcategory, categoryId: cat.id } },
  });
  if (!sub) return false;
  await prisma.subcategory.delete({ where: { id: sub.id } });
  return true;
};

export const deleteItemById = async (id: string): Promise<boolean> => {
  const itemId = Number(id);

  const existing = await prisma.item.findUnique({ where: { id: itemId } });
  if (!existing) return false;

  try {
    await prisma.$transaction([
      prisma.itemIngredient.deleteMany({ where: { itemId } }),
      prisma.itemAddon.deleteMany({ where: { itemId } }),
      prisma.item.delete({ where: { id: itemId } }),
    ]);
    return true;
  } catch (err) {
    console.error("deleteItemById failed:", err);
    throw err;
  }
};


export const deleteAddon = async (addon: string): Promise<boolean> => {
  const existing = await prisma.addon.findUnique({ where: { name: addon } });
  if (!existing) return false;

  try {
    await prisma.$transaction([
      prisma.itemAddon.deleteMany({ where: { addonId: existing.id } }),
      prisma.addon.delete({ where: { id: existing.id } }),
    ]);
    return true;
  } catch (err) {
    console.error("deleteAddon failed:", err);
    throw err;
  }
};

export const deleteIngredient = async (ingredient: string): Promise<boolean> => {
  const existing = await prisma.ingredient.findUnique({
    where: { name: ingredient },
  });
  if (!existing) return false;

  try {
    await prisma.$transaction([
      prisma.itemIngredient.deleteMany({ where: { ingredientId: existing.id } }),
      prisma.ingredient.delete({ where: { id: existing.id } }),
    ]);
    return true;
  } catch (err) {
    console.error("deleteIngredient failed:", err);
    throw err;
  }
};

// -------------------- UPDATE FUNCTIONS --------------------

export const updateItemById = async (
  id: string,
  updatedFields: Partial<Item>
): Promise<boolean> => {
  await prisma.item.update({
    where: { id: Number(id) },
    data: {
      name: updatedFields.name,
      description: updatedFields.desc,
      cost: updatedFields.cost,
      isVeg: updatedFields.isVeg,
    },
  });
  return true;
};

export const updateCategoryName = async (
  oldCategory: string,
  newCategory: string
): Promise<boolean> => {
  const cat = await prisma.category.findUnique({ where: { name: oldCategory } });
  if (!cat) return false;
  await prisma.category.update({
    where: { id: cat.id },
    data: { name: newCategory },
  });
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