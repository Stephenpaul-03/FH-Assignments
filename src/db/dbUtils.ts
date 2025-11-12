// -------------------- PRISMA CLIENT --------------------

import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

type PrismaTx = Omit<
  PrismaClient,
  "$connect" | "$disconnect" | "$on" | "$transaction" | "$extends"
>;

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

export type NewItem = Omit<Item, "id">;
// -------------------- HELPERS --------------------

export const ensureCategory = async (category: string) => {
  try {
    if (!category || typeof category !== "string") {
      throw new Error("Invalid category name provided");
    }

    return await prisma.category.upsert({
      where: { name: category },
      update: {},
      create: { name: category },
    });
  } catch (err) {
    console.error(`Error ensuring category "${category}":`, err);
    throw new Error("Failed to ensure category");
  }
};

export const ensureSubcategory = async (categoryId: number, subcategory: string) => {
  try {
    if (!categoryId || !subcategory) {
      throw new Error("Invalid subcategory or categoryId provided");
    }

    return await prisma.subcategory.upsert({
      where: { name_categoryId: { name: subcategory, categoryId } },
      update: {},
      create: { name: subcategory, categoryId },
    });
  } catch (err) {
    console.error(`Error ensuring subcategory "${subcategory}":`, err);
    throw new Error("Failed to ensure subcategory");
  }
};

export const ensureEntity = async (type: "ingredient" | "addon", name: string) => {
  try {
    if (!name || typeof name !== "string") {
      throw new Error("Invalid entity name provided");
    }

    if (type === "ingredient") {
      return await prisma.ingredient.upsert({
        where: { name },
        update: {},
        create: { name },
      });
    } else {
      return await prisma.addon.upsert({
        where: { name },
        update: {},
        create: { name },
      });
    }
  } catch (err) {
    console.error(`Error ensuring ${type} "${name}":`, err);
    throw new Error(`Failed to ensure ${type}`);
  }
};

export const linkIngredientsToItem = async (
  tx: PrismaTx,
  itemId: number,
  ingredients: string[]
) => {
  try {
    if (!Array.isArray(ingredients)) {
      throw new Error("Ingredients must be an array");
    }

    for (const ing of ingredients) {
      if (!ing) continue; // skip invalid
      const ingredient = await tx.ingredient.upsert({
        where: { name: ing },
        update: {},
        create: { name: ing },
      });
      await tx.itemIngredient.create({
        data: { itemId, ingredientId: ingredient.id },
      });
    }
  } catch (err) {
    console.error(`Error linking ingredients to item ID ${itemId}:`, err);
    throw new Error("Failed to link ingredients to item");
  }
};

export const linkAddonsToItem = async (
  tx: PrismaTx,
  itemId: number,
  addons: string[]
) => {
  try {
    if (!Array.isArray(addons)) {
      throw new Error("Addons must be an array");
    }

    for (const addon of addons) {
      if (!addon) continue; // skip invalid
      const addonRec = await tx.addon.upsert({
        where: { name: addon },
        update: {},
        create: { name: addon },
      });
      await tx.itemAddon.create({
        data: { itemId, addonId: addonRec.id },
      });
    }
  } catch (err) {
    console.error(`Error linking addons to item ID ${itemId}:`, err);
    throw new Error("Failed to link addons to item");
  }
};

export const mapItemRecord = (item: any): Item => {
  try {
    if (!item) {
      throw new Error("Invalid item record");
    }

    return {
      id: item.id?.toString() ?? "",
      name: item.name ?? "",
      desc: item.description ?? "",
      cost: Number(item.cost ?? 0),
      category: item.category?.name || "",
      subcategory: item.subcategory?.name,
      isVeg: Boolean(item.isVeg),
      ingredients: Array.isArray(item.ingredients)
        ? item.ingredients.map((i: any) => i.ingredient?.name ?? "")
        : [],
      addons: Array.isArray(item.addons)
        ? item.addons.map((a: any) => a.addon?.name ?? "")
        : [],
    };
  } catch (err) {
    console.error("Error mapping item record:", err);
    throw new Error("Failed to map item record");
  }
};

export const deleteItemRelations = async (tx: PrismaTx, itemIds: number[]) => {
  try {
    if (!Array.isArray(itemIds) || itemIds.length === 0) return;

    await tx.itemIngredient.deleteMany({ where: { itemId: { in: itemIds } } });
    await tx.itemAddon.deleteMany({ where: { itemId: { in: itemIds } } });
  } catch (err) {
    console.error("Error deleting item relations:", err);
    throw new Error("Failed to delete item relations");
  }
};

export const deleteItemsCompletely = async (tx: PrismaTx, itemIds: number[]) => {
  try {
    if (!Array.isArray(itemIds) || itemIds.length === 0) return;

    await deleteItemRelations(tx, itemIds);
    await tx.item.deleteMany({ where: { id: { in: itemIds } } });
  } catch (err) {
    console.error("Error deleting items completely:", err);
    throw new Error("Failed to delete items completely");
  }
};

export const fullItemInclude = {
  category: true,
  subcategory: true,
  ingredients: { include: { ingredient: true } },
  addons: { include: { addon: true } },
};
