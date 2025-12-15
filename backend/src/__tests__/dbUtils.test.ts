jest.unmock("../db/dbUtils");

import * as realDb from "../db/dbUtils";
import { dbLogger } from "../utils/logger";

const {
  prisma,
  mapItemRecord,
  deleteItemRelations,
  deleteItemsCompletely,
  ensureCategory,
  ensureSubcategory,
  ensureEntity,
  linkIngredientsToItem,
  linkAddonsToItem,
} = realDb;

describe("dbUtils.ts", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ---------- mapItemRecord ----------
  describe("mapItemRecord", () => {
    test("maps a valid Prisma item record", () => {
      const item = {
        id: 12,
        name: "Paneer Roll",
        description: "Tasty",
        cost: "150",
        category: { name: "Starters" },
        subcategory: { name: "Veg Rolls" },
        isVeg: 1,
        ingredients: [{ ingredient: { name: "Paneer" } }],
        addons: [{ addon: { name: "Cheese" } }],
      };

      const mapped = mapItemRecord(item);

      expect(mapped).toEqual({
        id: "12",
        name: "Paneer Roll",
        desc: "Tasty",
        cost: 150,
        category: "Starters",
        subcategory: "Veg Rolls",
        isVeg: true,
        ingredients: ["Paneer"],
        addons: ["Cheese"],
      });
    });

    test("throws when given null", () => {
      expect(() => mapItemRecord(null as any)).toThrow(
        "Failed to map item record"
      );
    });

    test("applies fallbacks when key fields missing", () => {
      const mapped = mapItemRecord({
        isVeg: 0,
        ingredients: undefined,
        addons: undefined,
      });

      expect(mapped).toEqual({
        id: "",
        name: "",
        desc: "",
        cost: 0,
        category: "",
        subcategory: undefined,
        isVeg: false,
        ingredients: [],
        addons: [],
      });
    });

    test("handles nested relations without names", () => {
      const mapped = mapItemRecord({
        id: 1,
        name: "Test",
        description: null,
        cost: "0",
        category: {},
        subcategory: {},
        isVeg: 1,
        ingredients: [{}, { ingredient: {} }],
        addons: [{}, { addon: {} }],
      });

      expect(mapped.ingredients).toEqual(["", ""]);
      expect(mapped.addons).toEqual(["", ""]);
    });
  });

  // ---------- deleteItemRelations ----------
  describe("deleteItemRelations", () => {
    test("does nothing on empty array", async () => {
      const tx: any = {
        itemIngredient: { deleteMany: jest.fn() },
        itemAddon: { deleteMany: jest.fn() },
      };

      await deleteItemRelations(tx, []);

      expect(tx.itemIngredient.deleteMany).not.toHaveBeenCalled();
      expect(tx.itemAddon.deleteMany).not.toHaveBeenCalled();
    });

    test("deletes when ids provided", async () => {
      const tx: any = {
        itemIngredient: { deleteMany: jest.fn() },
        itemAddon: { deleteMany: jest.fn() },
      };

      await deleteItemRelations(tx, [1, 2, 3]);

      expect(tx.itemIngredient.deleteMany).toHaveBeenCalledWith({
        where: { itemId: { in: [1, 2, 3] } },
      });

      expect(tx.itemAddon.deleteMany).toHaveBeenCalledWith({
        where: { itemId: { in: [1, 2, 3] } },
      });
    });

    test("returns early when ids is not an array", async () => {
      const tx: any = {
        itemIngredient: { deleteMany: jest.fn() },
        itemAddon: { deleteMany: jest.fn() },
      };

      await deleteItemRelations(tx, null as any);

      expect(tx.itemIngredient.deleteMany).not.toHaveBeenCalled();
      expect(tx.itemAddon.deleteMany).not.toHaveBeenCalled();
    });

    test("throws when relation deletion fails", async () => {
      const tx: any = {
        itemIngredient: {
          deleteMany: jest.fn().mockRejectedValue(new Error("fail")),
        },
        itemAddon: { deleteMany: jest.fn() },
      };

      await expect(deleteItemRelations(tx, [1])).rejects.toThrow(
        "Failed to delete item relations"
      );

      expect(dbLogger.error).toHaveBeenCalledWith(
        expect.stringContaining("Error deleting item relations"),
        expect.objectContaining({ error: expect.any(Error) })
      );
    });
  });

  // ---------- ensureCategory ----------
  describe("ensureCategory", () => {
    test("ensures category via upsert", async () => {
      const mockResult = {
        id: 10,
        name: "Snacks",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      jest.spyOn(realDb.prisma.category, "upsert").mockResolvedValue(mockResult);

      const result = await realDb.ensureCategory("Snacks");

      expect(result).toBe(mockResult);
    });

    test("throws when category is invalid", async () => {
      await expect(ensureCategory("" as any)).rejects.toThrow(
        "Failed to ensure category"
      );

      expect(dbLogger.error).toHaveBeenCalledWith(
        expect.stringContaining('Error ensuring category ""'),
        expect.objectContaining({ error: expect.any(Error) })
      );
    });

    test("wraps prisma failures", async () => {
      jest
        .spyOn(prisma.category, "upsert")
        .mockRejectedValueOnce(new Error("db down"));

      await expect(ensureCategory("Snacks")).rejects.toThrow(
        "Failed to ensure category"
      );

      expect(dbLogger.error).toHaveBeenCalledWith(
        expect.stringContaining('Error ensuring category "Snacks"'),
        expect.objectContaining({ error: expect.any(Error) })
      );
    });
  });

  // ---------- ensureSubcategory ----------
  describe("ensureSubcategory", () => {
    test("ensures subcategory via upsert", async () => {
      const mockResult = {
        id: 22,
        name: "Dry",
        categoryId: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      jest
        .spyOn(realDb.prisma.subcategory, "upsert")
        .mockResolvedValue(mockResult);

      const result = await realDb.ensureSubcategory(3, "Dry");

      expect(result).toBe(mockResult);
    });

    test("throws when categoryId or name invalid", async () => {
      await expect(ensureSubcategory(0 as any, "")).rejects.toThrow(
        "Failed to ensure subcategory"
      );

      expect(dbLogger.error).toHaveBeenCalledWith(
        expect.stringContaining('Error ensuring subcategory ""'),
        expect.objectContaining({ error: expect.any(Error) })
      );
    });

    test("wraps prisma failures for subcategory", async () => {
      jest
        .spyOn(prisma.subcategory, "upsert")
        .mockRejectedValueOnce(new Error("db down"));

      await expect(ensureSubcategory(1, "Dry")).rejects.toThrow(
        "Failed to ensure subcategory"
      );

      expect(dbLogger.error).toHaveBeenCalledWith(
        expect.stringContaining('Error ensuring subcategory "Dry"'),
        expect.objectContaining({ error: expect.any(Error) })
      );
    });
  });

  // ---------- ensureEntity ----------
  describe("ensureEntity", () => {
    test("ensures ingredient", async () => {
      const mockResult = {
        id: 5,
        name: "Salt",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      jest
        .spyOn(realDb.prisma.ingredient, "upsert")
        .mockResolvedValue(mockResult);

      const result = await realDb.ensureEntity("ingredient", "Salt");

      expect(result).toBe(mockResult);
    });

    test("ensures addon", async () => {
      const mockResult = {
        id: 7,
        name: "Extra Sauce",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      jest.spyOn(realDb.prisma.addon, "upsert").mockResolvedValue(mockResult);

      const result = await realDb.ensureEntity("addon", "Extra Sauce");

      expect(result).toBe(mockResult);
    });

    test("throws when entity name invalid", async () => {
      await expect(ensureEntity("ingredient", "" as any)).rejects.toThrow(
        "Failed to ensure ingredient"
      );

      expect(dbLogger.error).toHaveBeenCalledWith(
        expect.stringContaining('Error ensuring ingredient ""'),
        expect.objectContaining({ error: expect.any(Error) })
      );
    });

    test("wraps prisma failures for ingredient", async () => {
      jest
        .spyOn(prisma.ingredient, "upsert")
        .mockRejectedValueOnce(new Error("nope"));

      await expect(ensureEntity("ingredient", "Salt")).rejects.toThrow(
        "Failed to ensure ingredient"
      );

      expect(dbLogger.error).toHaveBeenCalledWith(
        expect.stringContaining('Error ensuring ingredient "Salt"'),
        expect.objectContaining({ error: expect.any(Error) })
      );
    });
  });

  // ---------- linkIngredientsToItem ----------
  describe("linkIngredientsToItem", () => {
    test("links ingredients by upserting and creating", async () => {
      const tx: any = {
        ingredient: { upsert: jest.fn().mockResolvedValue({ id: 10 }) },
        itemIngredient: { create: jest.fn().mockResolvedValue({}) },
      };

      await realDb.linkIngredientsToItem(tx, 99, ["Salt", "Pepper"]);

      expect(tx.ingredient.upsert).toHaveBeenCalledTimes(2);
      expect(tx.itemIngredient.create).toHaveBeenCalledTimes(2);
    });

    test("skips falsy ingredients", async () => {
      const tx: any = {
        ingredient: { upsert: jest.fn().mockResolvedValue({ id: 42 }) },
        itemIngredient: { create: jest.fn().mockResolvedValue({}) },
      };

      await linkIngredientsToItem(tx, 1, ["Salt", "", undefined as any]);

      expect(tx.ingredient.upsert).toHaveBeenCalledTimes(1);
      expect(tx.itemIngredient.create).toHaveBeenCalledTimes(1);
    });

    test("throws when ingredients is not array", async () => {
      const tx: any = {
        ingredient: { upsert: jest.fn() },
        itemIngredient: { create: jest.fn() },
      };

      await expect(
        linkIngredientsToItem(tx, 1, null as any)
      ).rejects.toThrow("Failed to link ingredients to item");

      expect(dbLogger.error).toHaveBeenCalledWith(
        expect.stringContaining("Error linking ingredients"),
        expect.objectContaining({ error: expect.any(Error) })
      );
    });
  });

  // ---------- linkAddonsToItem ----------
  describe("linkAddonsToItem", () => {
    test("links addons by upserting and creating", async () => {
      const tx: any = {
        addon: { upsert: jest.fn().mockResolvedValue({ id: 8 }) },
        itemAddon: { create: jest.fn().mockResolvedValue({}) },
      };

      await realDb.linkAddonsToItem(tx, 50, ["Cheese", "Sauce"]);

      expect(tx.addon.upsert).toHaveBeenCalledTimes(2);
      expect(tx.itemAddon.create).toHaveBeenCalledTimes(2);
    });

    test("skips falsy addons", async () => {
      const tx: any = {
        addon: { upsert: jest.fn().mockResolvedValue({ id: 8 }) },
        itemAddon: { create: jest.fn().mockResolvedValue({}) },
      };

      await linkAddonsToItem(tx, 50, ["Cheese", ""]);

      expect(tx.addon.upsert).toHaveBeenCalledTimes(1);
      expect(tx.itemAddon.create).toHaveBeenCalledTimes(1);
    });

    test("throws when addons is not array", async () => {
      const tx: any = {
        addon: { upsert: jest.fn() },
        itemAddon: { create: jest.fn() },
      };

      await expect(linkAddonsToItem(tx, 1, null as any)).rejects.toThrow(
        "Failed to link addons to item"
      );

      expect(dbLogger.error).toHaveBeenCalledWith(
        expect.stringContaining("Error linking addons"),
        expect.objectContaining({ error: expect.any(Error) })
      );
    });
  });

  // ---------- deleteItemsCompletely ----------
  describe("deleteItemsCompletely", () => {
    test("calls deleteItemRelations and then deletes items", async () => {
      const tx: any = {
        itemIngredient: { deleteMany: jest.fn() },
        itemAddon: { deleteMany: jest.fn() },
        item: { deleteMany: jest.fn() },
      };

      const mockDeleteRelations = jest
        .spyOn(realDb, "deleteItemRelations")
        .mockResolvedValue(undefined);

      await realDb.deleteItemsCompletely(tx, [1, 2]);

      expect(mockDeleteRelations).toHaveBeenCalledWith(tx, [1, 2]);
      expect(tx.item.deleteMany).toHaveBeenCalledWith({
        where: { id: { in: [1, 2] } },
      });
    });

    test("returns early when ids invalid", async () => {
      const tx: any = {
        itemIngredient: { deleteMany: jest.fn() },
        itemAddon: { deleteMany: jest.fn() },
        item: { deleteMany: jest.fn() },
      };

      await deleteItemsCompletely(tx, null as any);

      expect(tx.item.deleteMany).not.toHaveBeenCalled();
    });

    test("throws when deletion fails", async () => {
      const tx: any = {
        itemIngredient: { deleteMany: jest.fn().mockResolvedValue(undefined) },
        itemAddon: { deleteMany: jest.fn().mockResolvedValue(undefined) },
        item: { deleteMany: jest.fn().mockRejectedValue(new Error("nope")) },
      };

      jest
        .spyOn(realDb, "deleteItemRelations")
        .mockResolvedValueOnce(undefined as any);

      await expect(deleteItemsCompletely(tx, [1])).rejects.toThrow(
        "Failed to delete items completely"
      );

      expect(dbLogger.error).toHaveBeenCalledWith(
        expect.stringContaining("Error deleting items completely"),
        expect.objectContaining({ error: expect.any(Error) })
      );
    });
  });
});
