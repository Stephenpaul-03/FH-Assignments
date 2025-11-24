import {
  addItem,
  deleteItemById,
  getAllItems,
  getItemById,
  getItemsByCategory,
  getItemsBySubcategory,
  updateItemById,
  updateItemCategory,
  updateItemSubcategory,
} from "../db/item.services";

import {
  prisma,
  ensureCategory,
  ensureSubcategory,
  linkIngredientsToItem,
  linkAddonsToItem,
  deleteItemRelations,
} from "../db/dbUtils";

import { dbLogger } from "../utils/logger";

describe("item.services.ts", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // addItem

  test("addItem creates item and links relations", async () => {
    (ensureCategory as jest.Mock).mockResolvedValue({ id: 1 });
    (ensureSubcategory as jest.Mock).mockResolvedValue({ id: 2 });

    (prisma.item.create as jest.Mock).mockResolvedValue({ id: 99 });

    const tx = {
      itemIngredient: { create: jest.fn() },
      itemAddon: { create: jest.fn() },
    };

    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) => cb(tx));

    await addItem({
      name: "Pizza",
      category: "Foods",
      subcategory: "Veg",
      desc: "Cheesy",
      cost: 200,
      isVeg: true,
      ingredients: ["Tomato"],
      addons: ["Cheese"],
    });

    expect(ensureCategory).toHaveBeenCalledWith("Foods");
    expect(ensureSubcategory).toHaveBeenCalledWith(1, "Veg");
    expect(linkIngredientsToItem).toHaveBeenCalled();
    expect(linkAddonsToItem).toHaveBeenCalled();
    expect(prisma.item.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          description: "Cheesy",
          cost: 200,
          isVeg: true,
        }),
      })
    );
    expect(dbLogger.info).toHaveBeenCalled();
  });

  test("addItem throws when missing name or category", async () => {
    await expect(addItem({} as any)).rejects.toThrow("Failed to add item");
    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("addItem throws when payload undefined", async () => {
    await expect(addItem(undefined as any)).rejects.toThrow("Failed to add item");
    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("addItem throws when payload null", async () => {
    await expect(addItem(null as any)).rejects.toThrow("Failed to add item");
    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("addItem handles ensureCategory failure", async () => {
    (ensureCategory as jest.Mock).mockRejectedValue(new Error("boom"));

    await expect(
      addItem({
        name: "X",
        category: "Y",
        cost: 1,
        isVeg: true,
        ingredients: [],
        addons: [],
      })
    ).rejects.toThrow("Failed to add item");

    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("addItem handles ensureSubcategory failure", async () => {
    (ensureCategory as jest.Mock).mockResolvedValue({ id: 1 });
    (ensureSubcategory as jest.Mock).mockRejectedValue(new Error("boom"));

    await expect(
      addItem({
        name: "Pizza",
        category: "Foods",
        subcategory: "Veg",
        cost: 100,
        isVeg: true,
        ingredients: [],
        addons: [],
      })
    ).rejects.toThrow("Failed to add item");

    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("addItem works when subcategory missing and defaults applied", async () => {
    (ensureCategory as jest.Mock).mockResolvedValue({ id: 1 });

    (prisma.item.create as jest.Mock).mockResolvedValue({ id: 10 });

    const tx = {
      itemIngredient: { create: jest.fn() },
      itemAddon: { create: jest.fn() },
    };

    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) => cb(tx));

    await addItem({
      name: "Plain",
      category: "Foods",
      cost: undefined,
      isVeg: undefined,
      ingredients: [],
      addons: [],
    });

    expect(ensureSubcategory).not.toHaveBeenCalled();
    expect(linkIngredientsToItem).not.toHaveBeenCalled();
    expect(linkAddonsToItem).not.toHaveBeenCalled();
    expect(dbLogger.info).toHaveBeenCalled();
  });

  test("addItem skips linking when relations undefined", async () => {
    (ensureCategory as jest.Mock).mockResolvedValue({ id: 1 });
    (prisma.item.create as jest.Mock).mockResolvedValue({ id: 11 });

    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) =>
      cb({
        itemIngredient: { create: jest.fn() },
        itemAddon: { create: jest.fn() },
      })
    );

    await addItem({
      name: "Solo",
      category: "Foods",
      cost: 10,
      isVeg: false,
      ingredients: undefined as any,
      addons: undefined as any,
    });

    expect(linkIngredientsToItem).not.toHaveBeenCalled();
    expect(linkAddonsToItem).not.toHaveBeenCalled();
  });

  // deleteItemById

  test("deleteItemById returns false when item not found", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue(null);

    const result = await deleteItemById("500");
    expect(result).toBe(false);
  });

  test("deleteItemById returns false on invalid ID", async () => {
    const result = await deleteItemById("abc");
    expect(result).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("deleteItemById deletes item when found", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue({ id: 10 });

    const tx = {
      item: { delete: jest.fn() },
    };

    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) => cb(tx));

    const result = await deleteItemById("10");

    expect(result).toBe(true);
    expect(deleteItemRelations).toHaveBeenCalledWith(tx, [10]);
  });

  test("deleteItemById returns false when transaction fails", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue({ id: 20 });
    (prisma.$transaction as jest.Mock).mockRejectedValue(new Error("boom"));

    const result = await deleteItemById("20");
    expect(result).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // getAllItems

  test("getAllItems maps items", async () => {
    (prisma.item.findMany as jest.Mock).mockResolvedValue([
      {
        id: 1,
        name: "Burger",
        description: "Nice",
        cost: 100,
        isVeg: true,
        category: { name: "Fast Food" },
        subcategory: null,
        ingredients: [],
        addons: [],
      },
    ]);

    const res = await getAllItems();
    expect(res[0].name).toBe("Burger");
  });

  test("getAllItems handles empty result", async () => {
    (prisma.item.findMany as jest.Mock).mockResolvedValue([]);

    const res = await getAllItems();
    expect(res).toEqual([]);
    expect(dbLogger.debug).toHaveBeenCalled();
  });

  test("getAllItems returns [] on error", async () => {
    (prisma.item.findMany as jest.Mock).mockRejectedValue(new Error("fail"));

    const res = await getAllItems();
    expect(res).toEqual([]);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // getItemById

  test("getItemById returns undefined on invalid id", async () => {
    const result = await getItemById("not-a-number");
    expect(result).toBeUndefined();
  });

  test("getItemById returns undefined when item not found", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue(null);

    const result = await getItemById("12");
    expect(result).toBeUndefined();
    expect(dbLogger.warn).toHaveBeenCalled();
  });

  test("getItemById maps item when found", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue({
      id: 5,
      name: "Momo",
      description: "Yummy",
      cost: 80,
      isVeg: false,
      category: { name: "Snacks" },
      subcategory: null,
      ingredients: [],
      addons: [],
    });

    const result = await getItemById("5");
    expect(result?.name).toBe("Momo");
  });

  test("getItemById returns undefined on internal error", async () => {
    (prisma.item.findUnique as jest.Mock).mockRejectedValue(new Error("boom"));

    const result = await getItemById("5");
    expect(result).toBeUndefined();
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // getItemsByCategory

  test("getItemsByCategory returns [] when category not found", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue(null);

    const result = await getItemsByCategory("Ghost");
    expect(result).toEqual([]);
  });

  test("getItemsByCategory returns [] when category empty", async () => {
    const result = await getItemsByCategory("");
    expect(result).toEqual([]);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("getItemsByCategory returns mapped items", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue({ id: 123 });

    (prisma.item.findMany as jest.Mock).mockResolvedValue([
      {
        id: 1,
        name: "Sandwich",
        description: "",
        cost: 50,
        isVeg: true,
        category: { name: "Snacks" },
        subcategory: null,
        ingredients: [],
        addons: [],
      },
    ]);

    const result = await getItemsByCategory("Snacks");
    expect(result[0].name).toBe("Sandwich");
  });

  test("getItemsByCategory handles internal error", async () => {
    (prisma.category.findUnique as jest.Mock).mockRejectedValue(
      new Error("boom")
    );

    const result = await getItemsByCategory("Snacks");
    expect(result).toEqual([]);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // getItemsBySubcategory

  test("getItemsBySubcategory returns [] if category not found", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue(null);

    const res = await getItemsBySubcategory("C", "S");
    expect(res).toEqual([]);
  });

  test("getItemsBySubcategory returns [] if subcategory not found", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue({ id: 50 });
    (prisma.subcategory.findUnique as jest.Mock).mockResolvedValue(null);

    const res = await getItemsBySubcategory("C", "S");
    expect(res).toEqual([]);
  });

  test("getItemsBySubcategory returns [] on invalid input", async () => {
    const res = await getItemsBySubcategory("", "");
    expect(res).toEqual([]);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("getItemsBySubcategory returns mapped items", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue({ id: 50 });
    (prisma.subcategory.findUnique as jest.Mock).mockResolvedValue({ id: 60 });

    (prisma.item.findMany as jest.Mock).mockResolvedValue([
      {
        id: 1,
        name: "Veg Roll",
        description: "",
        cost: 40,
        isVeg: true,
        category: { name: "Snacks" },
        subcategory: { name: "Rolls" },
        ingredients: [],
        addons: [],
      },
    ]);

    const result = await getItemsBySubcategory("Snacks", "Rolls");
    expect(result[0].name).toBe("Veg Roll");
  });

  test("getItemsBySubcategory handles internal error", async () => {
    (prisma.category.findUnique as jest.Mock).mockRejectedValue(
      new Error("boom")
    );

    const result = await getItemsBySubcategory("C", "S");
    expect(result).toEqual([]);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // updateItemById

  test("updateItemById returns false when item not found", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue(null);

    const result = await updateItemById("1", { name: "Test" });
    expect(result).toBe(false);
  });

  test("updateItemById returns false on invalid id", async () => {
    const result = await updateItemById("not-number", { name: "X" } as any);
    expect(result).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("updateItemById updates values + relations", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue({
      id: 20,
      name: "OldName",
      description: "",
      cost: 100,
      isVeg: true,
    });

    const tx = {
      item: { update: jest.fn() },
      itemIngredient: { deleteMany: jest.fn() },
      itemAddon: { deleteMany: jest.fn() },
    };

    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) => cb(tx));

    await updateItemById("20", {
      name: "NewName",
      desc: "Updated desc",
      cost: 250,
      isVeg: false,
      ingredients: ["Salt"],
      addons: ["Cheese"],
    });

    expect(tx.item.update).toHaveBeenCalledWith({
      where: { id: 20 },
      data: expect.objectContaining({
        name: "NewName",
        description: "Updated desc",
        cost: 250,
        isVeg: false,
      }),
    });
    expect(linkIngredientsToItem).toHaveBeenCalled();
    expect(linkAddonsToItem).toHaveBeenCalled();
    expect(dbLogger.info).toHaveBeenCalled();
  });

  test("updateItemById reuses existing values when updates missing", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue({
      id: 30,
      name: "KeepName",
      description: "KeepDesc",
      cost: 500,
      isVeg: true,
    });

    const tx = {
      item: { update: jest.fn() },
      itemIngredient: { deleteMany: jest.fn() },
      itemAddon: { deleteMany: jest.fn() },
    };

    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) => cb(tx));

    await updateItemById("30", {});

    expect(tx.item.update).toHaveBeenCalledWith({
      where: { id: 30 },
      data: {
        name: "KeepName",
        description: "KeepDesc",
        cost: 500,
        isVeg: true,
      },
    });
  });

  test("updateItemById clears relations when arrays empty", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue({
      id: 31,
      name: "Name",
      description: "",
      cost: 10,
      isVeg: true,
    });

    const tx = {
      item: { update: jest.fn() },
      itemIngredient: { deleteMany: jest.fn() },
      itemAddon: { deleteMany: jest.fn() },
    };

    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) => cb(tx));

    await updateItemById("31", { ingredients: [], addons: [] });

    expect(tx.itemIngredient.deleteMany).toHaveBeenCalledWith({
      where: { itemId: 31 },
    });
    expect(tx.itemAddon.deleteMany).toHaveBeenCalledWith({
      where: { itemId: 31 },
    });
    expect(linkIngredientsToItem).not.toHaveBeenCalled();
    expect(linkAddonsToItem).not.toHaveBeenCalled();
  });

  test("updateItemById returns false on transaction failure", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue({ id: 20 });

    (prisma.$transaction as jest.Mock).mockRejectedValue(new Error("boom"));

    const result = await updateItemById("20", { name: "X" });
    expect(result).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // updateItemCategory

  test("updateItemCategory updates category", async () => {
    (ensureCategory as jest.Mock).mockResolvedValue({ id: 7 });
    (prisma.item.update as jest.Mock).mockResolvedValue({});

    const res = await updateItemCategory("3", "NewCat");
    expect(res).toBe(true);
  });

  test("updateItemCategory returns false on invalid ID", async () => {
    const res = await updateItemCategory("abc", "Cat");
    expect(res).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("updateItemCategory returns false when ensureCategory fails", async () => {
    (ensureCategory as jest.Mock).mockRejectedValue(new Error("fail"));

    const res = await updateItemCategory("3", "Cat");
    expect(res).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("updateItemCategory returns false when update fails", async () => {
    (ensureCategory as jest.Mock).mockResolvedValue({ id: 7 });
    (prisma.item.update as jest.Mock).mockRejectedValue(new Error("boom"));

    const res = await updateItemCategory("3", "Cat");
    expect(res).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // updateItemSubcategory

  test("updateItemSubcategory returns false on invalid id", async () => {
    const result = await updateItemSubcategory("abc", "Sub");
    expect(result).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("updateItemSubcategory returns false when item not found", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue(null);

    const result = await updateItemSubcategory("12", "NewSub");
    expect(result).toBe(false);
  });

  test("updateItemSubcategory updates subcategory", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue({
      id: 55,
      category: { id: 100 },
    });

    (ensureSubcategory as jest.Mock).mockResolvedValue({ id: 777 });
    (prisma.item.update as jest.Mock).mockResolvedValue({});

    const result = await updateItemSubcategory("55", "NewSub");
    expect(result).toBe(true);
  });

  test("updateItemSubcategory returns false when update fails", async () => {
    (prisma.item.findUnique as jest.Mock).mockResolvedValue({
      id: 55,
      category: { id: 100 },
    });

    (ensureSubcategory as jest.Mock).mockResolvedValue({ id: 777 });
    (prisma.item.update as jest.Mock).mockRejectedValue(new Error("boom"));

    const res = await updateItemSubcategory("55", "NewSub");
    expect(res).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("addItem applies empty description when desc is undefined", async () => {
    (ensureCategory as jest.Mock).mockResolvedValue({ id: 1 });
    (prisma.item.create as jest.Mock).mockResolvedValue({ id: 99 });

    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) =>
      cb({
        itemIngredient: { create: jest.fn() },
        itemAddon: { create: jest.fn() },
      })
    );

    await addItem({
      name: "Test",
      category: "Cat",
      desc: undefined,
      cost: 1,
      isVeg: true,
      ingredients: [],
      addons: [],
    });

    expect(prisma.item.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          description: "",
        }),
      })
    );
  });
  
  it("addItem throws when name or category missing", async () => {
    await expect(addItem({} as any)).rejects.toThrow("Failed to add item");

    await expect(addItem({ name: "Tea" } as any)).rejects.toThrow(
      "Failed to add item"
    );
  });
});
