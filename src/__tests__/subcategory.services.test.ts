import {
  addSubcategory,
  deleteSubcategory,
  updateSubcategoryName,
} from "../db/subcategory.services";

import { prisma, ensureCategory, ensureSubcategory } from "../db/dbUtils";

import { dbLogger } from "../utils/logger";

describe("subcategory.services.ts", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // addSubcategory
  test("addSubcategory calls ensureCategory + ensureSubcategory", async () => {
    (ensureCategory as jest.Mock).mockResolvedValue({ id: 1 });
    (ensureSubcategory as jest.Mock).mockResolvedValue({ id: 2 });

    await addSubcategory("Foods", "Veg");

    expect(ensureCategory).toHaveBeenCalledWith("Foods");
    expect(ensureSubcategory).toHaveBeenCalledWith(1, "Veg");
    expect(dbLogger.info).toHaveBeenCalled();
  });

  test("addSubcategory throws when invalid", async () => {
    await expect(addSubcategory("", "x")).rejects.toThrow(
      "Failed to add subcategory"
    );
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // deleteSubcategory
  test("deleteSubcategory returns false when category not found", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue(null);

    const res = await deleteSubcategory("Ghost", "Whatever");

    expect(res).toBe(false);
    expect(dbLogger.warn).toHaveBeenCalled();
  });

  test("deleteSubcategory returns false when subcategory not found", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue({ id: 1 });
    (prisma.subcategory.findUnique as jest.Mock).mockResolvedValue(null);

    const res = await deleteSubcategory("Cat", "Missing");

    expect(res).toBe(false);
    expect(dbLogger.warn).toHaveBeenCalled();
  });

  test("deleteSubcategory without cascade fails when items > 0", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue({ id: 10 });
    (prisma.subcategory.findUnique as jest.Mock).mockResolvedValue({ id: 20 });

    (prisma.item.findMany as jest.Mock).mockResolvedValue([
      { id: 5, name: "Pizza" },
    ]);

    const res = await deleteSubcategory("Foods", "Italian", false);
    expect(res).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();

    expect(dbLogger.error).toHaveBeenCalled();
  });

  test("deleteSubcategory cascade deletes items + subcategory", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue({ id: 10 });
    (prisma.subcategory.findUnique as jest.Mock).mockResolvedValue({ id: 20 });
    (prisma.item.findMany as jest.Mock).mockResolvedValue([
      { id: 5 },
      { id: 6 },
    ]);

    const tx = {
      subcategory: { delete: jest.fn() },
    };

    jest
      .spyOn(require("../db/dbUtils"), "deleteItemsCompletely")
      .mockResolvedValue(undefined);

    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) => cb(tx));

    const result = await deleteSubcategory("Foods", "Veg", true);

    expect(result).toBe(true);
    expect(require("../db/dbUtils").deleteItemsCompletely).toHaveBeenCalledWith(
      tx,
      [5, 6]
    );

    expect(tx.subcategory.delete).toHaveBeenCalledWith({
      where: { id: 20 },
    });
  });

  test("deleteSubcategory deletes directly when no items", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue({ id: 10 });
    (prisma.subcategory.findUnique as jest.Mock).mockResolvedValue({ id: 20 });
    (prisma.item.findMany as jest.Mock).mockResolvedValue([]);

    const tx = {
      subcategory: { delete: jest.fn() },
    };

    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) => cb(tx));

    const res = await deleteSubcategory("Foods", "Veg");

    expect(res).toBe(true);
    expect(tx.subcategory.delete).toHaveBeenCalled();
  });

  // updateSubcategoryName
  test("updateSubcategoryName returns false when category not found", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue(null);

    const res = await updateSubcategoryName("Cat", "old", "new");
    expect(res).toBe(false);
  });

  test("updateSubcategoryName returns false when subcategory not found", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue({ id: 5 });
    (prisma.subcategory.findUnique as jest.Mock).mockResolvedValue(null);

    const res = await updateSubcategoryName("Cat", "old", "new");
    expect(res).toBe(false);
  });

  test("updateSubcategoryName updates successfully", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue({ id: 5 });
    (prisma.subcategory.findUnique as jest.Mock).mockResolvedValue({
      id: 9,
      name: "old",
    });

    (prisma.subcategory.update as jest.Mock).mockResolvedValue({
      id: 9,
      name: "new",
    });

    const res = await updateSubcategoryName("Cat", "old", "new");

    expect(res).toBe(true);
    expect(prisma.subcategory.update).toHaveBeenCalledWith({
      where: { id: 9 },
      data: { name: "new" },
    });
    expect(dbLogger.info).toHaveBeenCalled();
  });

  // addSubcategory
  test("addSubcategory handles ensureCategory/ensureSubcategory failure", async () => {
    (ensureCategory as jest.Mock).mockRejectedValue(new Error("boom"));

    await expect(addSubcategory("Food", "Veg")).rejects.toThrow(
      "Failed to add subcategory"
    );

    expect(dbLogger.error).toHaveBeenCalled();
  });

  // deleteSubcategory
  test("deleteSubcategory returns false on invalid input", async () => {
    const res = await deleteSubcategory("", "");
    expect(res).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // updateSubcategoryName
  test("updateSubcategoryName returns false on missing inputs", async () => {
    const res = await updateSubcategoryName("", "", "");
    expect(res).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // updateSubcategoryName
  test("updateSubcategoryName returns false when update fails", async () => {
    (prisma.category.findUnique as jest.Mock).mockResolvedValue({ id: 5 });
    (prisma.subcategory.findUnique as jest.Mock).mockResolvedValue({
      id: 10,
      name: "old",
    });

    (prisma.subcategory.update as jest.Mock).mockRejectedValue(
      new Error("boom")
    );

    const res = await updateSubcategoryName("Cat", "old", "new");

    expect(res).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });
});
