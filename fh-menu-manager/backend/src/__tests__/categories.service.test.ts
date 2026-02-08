import {
  addCategory,
  deleteCategory,
  getCategories,
  updateCategoryName,
} from "../db/categories.services";

import { prisma, ensureCategory, deleteItemsCompletely } from "../db/dbUtils";
import { dbLogger } from "../utils/logger";

jest.mock("../db/dbUtils", () => ({
  ...jest.requireActual("../db/dbUtils"),
  ensureCategory: jest.fn(),
  deleteItemsCompletely: jest.fn(),
  prisma: {
    category: {
      findUnique: jest.fn(),
      delete: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
    },
    subcategory: {
      deleteMany: jest.fn(),
    },
    item: {
      findMany: jest.fn(),
    },
    $transaction: jest.fn(),
  },
}));

jest.mock("../utils/logger", () => ({
  dbLogger: {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
    debug: jest.fn(),
  },
}));

describe("categories.services.ts", () => {
  beforeEach(() => jest.clearAllMocks());


  // addCategory
  describe("addCategory", () => {
    test("calls ensureCategory", async () => {
      (ensureCategory as jest.Mock).mockResolvedValue({
        id: 1,
        name: "Starters",
      });

      await addCategory("Starters");

      expect(ensureCategory).toHaveBeenCalledWith("Starters");
      expect(dbLogger.info).toHaveBeenCalled();
    });

    test("throws on invalid input", async () => {
      await expect(addCategory("")).rejects.toThrow("Failed to add category");
      expect(dbLogger.error).toHaveBeenCalled();
    });

    test("handles ensureCategory failure", async () => {
      (ensureCategory as jest.Mock).mockRejectedValue(new Error("boom"));

      await expect(addCategory("Snacks")).rejects.toThrow(
        "Failed to add category"
      );
      expect(dbLogger.error).toHaveBeenCalled();
    });
  });

  // deleteCategory
  describe("deleteCategory", () => {
    test("returns false on invalid input", async () => {
      const result = await deleteCategory("");
      expect(result).toBe(false);
      expect(dbLogger.error).toHaveBeenCalled();
    });

    test("returns false when category not found", async () => {
      (prisma.category.findUnique as jest.Mock).mockResolvedValue(null);

      const result = await deleteCategory("DoesNotExist");

      expect(result).toBe(false);
      expect(dbLogger.warn).toHaveBeenCalled();
    });

    test("cascade=true deletes category and all items", async () => {
      (prisma.category.findUnique as jest.Mock).mockResolvedValue({
        id: 10,
        name: "Meals",
        subcategories: [],
        items: [],
      });

      const tx = {
        item: { findMany: jest.fn().mockResolvedValue([{ id: 99 }]) },
        subcategory: { deleteMany: jest.fn() },
        category: { delete: jest.fn() },
      };

      (prisma.$transaction as jest.Mock).mockImplementation(async (cb) =>
        cb(tx)
      );

      const result = await deleteCategory("Meals", true);

      expect(result).toBe(true);
      expect(deleteItemsCompletely).toHaveBeenCalled();
      expect(tx.category.delete).toHaveBeenCalledWith({ where: { id: 10 } });
      expect(dbLogger.info).toHaveBeenCalled();
    });

    test("non-cascade: deletes when no items but has subcategories", async () => {
      (prisma.category.findUnique as jest.Mock).mockResolvedValue({
        id: 20,
        name: "Desserts",
        subcategories: [{ id: 1 }],
        items: [],
      });

      const tx = {
        subcategory: { deleteMany: jest.fn() },
        category: { delete: jest.fn() },
      };

      (prisma.$transaction as jest.Mock).mockImplementation(async (cb) =>
        cb(tx)
      );

      const result = await deleteCategory("Desserts");

      expect(result).toBe(true);
      expect(tx.subcategory.deleteMany).toHaveBeenCalledWith({
        where: { categoryId: 20 },
      });
    });

    test("throws error when category has items/subcategories (no cascade)", async () => {
      (prisma.category.findUnique as jest.Mock).mockResolvedValue({
        id: 30,
        name: "Drinks",
        subcategories: [{ id: 1 }],
        items: [{ id: 2 }],
      });

      const result = await deleteCategory("Drinks");

      expect(result).toBe(false);
      expect(dbLogger.error).toHaveBeenCalled();
    });

    test("deleteCategory deletes simple category when no items and no subcategories", async () => {
      (prisma.category.findUnique as jest.Mock).mockResolvedValue({
        id: 40,
        name: "Solo",
        subcategories: [],
        items: [],
      });

      (prisma.category.delete as jest.Mock).mockResolvedValue({
        id: 40,
        name: "Solo",
      });

      const result = await deleteCategory("Solo");

      expect(result).toBe(true);
      expect(prisma.category.delete).toHaveBeenCalledWith({
        where: { id: 40 },
      });
      expect(dbLogger.info).toHaveBeenCalled();
    });
  });

  // getCategories
  describe("getCategories", () => {
    test("returns mapped categories", async () => {
      (prisma.category.findMany as jest.Mock).mockResolvedValue([
        {
          id: 1,
          name: "Starters",
          subcategories: [
            { id: 11, name: "Veg" },
            { id: 12, name: "Non-Veg" },
          ],
        },
      ]);

      const result = await getCategories();

      expect(result).toEqual([
        {
          id: 1,
          name: "Starters",
          subcategories: [
            { id: 11, name: "Veg" },
            { id: 12, name: "Non-Veg" },
          ],
        },
      ]);
    });

    test("handles empty result", async () => {
      (prisma.category.findMany as jest.Mock).mockResolvedValue([]);

      const result = await getCategories();
      expect(result).toEqual([]);
      expect(dbLogger.debug).toHaveBeenCalled();
    });

    test("returns [] on error", async () => {
      (prisma.category.findMany as jest.Mock).mockRejectedValue(
        new Error("err")
      );

      const result = await getCategories();

      expect(result).toEqual([]);
      expect(dbLogger.error).toHaveBeenCalled();
    });
  });

  // updateCategoryName
  describe("updateCategoryName", () => {
    test("returns false when missing inputs", async () => {
      const result = await updateCategoryName("", "");
      expect(result).toBe(false);
      expect(dbLogger.error).toHaveBeenCalled();
    });

    test("returns false when new category already exists", async () => {
      (prisma.category.findUnique as jest.Mock).mockResolvedValueOnce({
        id: 99,
      });

      const result = await updateCategoryName("Old", "Existing");
      expect(result).toBe(false);
      expect(dbLogger.error).toHaveBeenCalled();
    });

    test("returns false when old category not found", async () => {
      (prisma.category.findUnique as jest.Mock).mockResolvedValueOnce(null);
      (prisma.category.findUnique as jest.Mock).mockResolvedValueOnce(null);

      const result = await updateCategoryName("MissingOld", "New");
      expect(result).toBe(false);
      expect(dbLogger.error).toHaveBeenCalled();
    });

    test("updates category name", async () => {
      (prisma.category.findUnique as jest.Mock).mockResolvedValueOnce(null);
      (prisma.category.findUnique as jest.Mock).mockResolvedValueOnce({
        id: 5,
        name: "Old",
      });

      (prisma.category.update as jest.Mock).mockResolvedValue({
        id: 5,
        name: "New",
      });

      const result = await updateCategoryName("Old", "New");

      expect(result).toBe(true);
      expect(prisma.category.update).toHaveBeenCalledWith({
        where: { id: 5 },
        data: { name: "New" },
      });
    });

    test("returns false when update throws", async () => {
      (prisma.category.findUnique as jest.Mock).mockResolvedValueOnce(null);
      (prisma.category.findUnique as jest.Mock).mockResolvedValueOnce({
        id: 8,
        name: "Old",
      });

      (prisma.category.update as jest.Mock).mockRejectedValue(
        new Error("boom")
      );

      const result = await updateCategoryName("Old", "New");
      expect(result).toBe(false);
      expect(dbLogger.error).toHaveBeenCalled();
    });
  });
});
