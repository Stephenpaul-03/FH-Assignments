import {
  addIngredient,
  deleteIngredient,
  getIngredients,
  updateIngredientName,
} from "../db/ingredients.services";
import { prisma, ensureEntity } from "../db/dbUtils";
import { dbLogger } from "../utils/logger";

describe("ingredients.services.ts", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // addIngredient
  test("addIngredient calls ensureEntity for ingredient", async () => {
    (ensureEntity as jest.Mock).mockResolvedValue({ id: 1, name: "Salt" });

    await addIngredient("Salt");

    expect(ensureEntity).toHaveBeenCalledWith("ingredient", "Salt");
    expect(dbLogger.info).toHaveBeenCalled();
  });

  test("addIngredient throws when invalid", async () => {
    await expect(addIngredient("" as any)).rejects.toThrow(
      "Failed to add ingredient"
    );

    expect(dbLogger.error).toHaveBeenCalled();
  });

  // deleteIngredient
  test("deleteIngredient returns false when ingredient not found", async () => {
    (prisma.ingredient.findUnique as jest.Mock).mockResolvedValue(null);

    const res = await deleteIngredient("Ghost");

    expect(res).toBe(false);
    expect(dbLogger.warn).toHaveBeenCalled();
  });

  test("deleteIngredient deletes ingredient and relations", async () => {
    (prisma.ingredient.findUnique as jest.Mock).mockResolvedValue({
      id: 9,
      name: "Pepper",
    });

    const tx = {
      itemIngredient: { deleteMany: jest.fn() },
      ingredient: { delete: jest.fn() },
    };

    (prisma.$transaction as jest.Mock).mockImplementation(async (cb) => cb(tx));

    const res = await deleteIngredient("Pepper");

    expect(res).toBe(true);

    expect(tx.itemIngredient.deleteMany).toHaveBeenCalledWith({
      where: { ingredientId: 9 },
    });

    expect(tx.ingredient.delete).toHaveBeenCalledWith({
      where: { id: 9 },
    });

    expect(dbLogger.info).toHaveBeenCalled();
  });

  // getIngredients
  test("getIngredients returns ingredient names", async () => {
    (prisma.ingredient.findMany as jest.Mock).mockResolvedValue([
      { name: "A" },
      { name: "B" },
    ]);

    const res = await getIngredients();
    expect(res).toEqual(["A", "B"]);
  });

  test("getIngredients returns [] on error", async () => {
    (prisma.ingredient.findMany as jest.Mock).mockRejectedValue(
      new Error("fail")
    );

    const res = await getIngredients();

    expect(res).toEqual([]);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // updateIngredientName
  test("updateIngredientName returns false when ingredient not found", async () => {
    (prisma.ingredient.findUnique as jest.Mock).mockResolvedValue(null);

    const res = await updateIngredientName("old", "new");
    expect(res).toBe(false);
  });

  test("updateIngredientName updates ingredient when found", async () => {
    (prisma.ingredient.findUnique as jest.Mock).mockResolvedValue({
      id: 12,
      name: "old",
    });

    (prisma.ingredient.update as jest.Mock).mockResolvedValue({
      id: 12,
      name: "new",
    });

    const res = await updateIngredientName("old", "new");

    expect(res).toBe(true);

    expect(prisma.ingredient.update).toHaveBeenCalledWith({
      where: { id: 12 },
      data: { name: "new" },
    });

    expect(dbLogger.info).toHaveBeenCalled();
  });

  // addIngredient – ensureEntity throws
  test("addIngredient handles ensureEntity failure", async () => {
    (ensureEntity as jest.Mock).mockRejectedValue(new Error("boom"));

    await expect(addIngredient("Onion")).rejects.toThrow(
      "Failed to add ingredient"
    );
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // deleteIngredient – invalid input
  test("deleteIngredient returns false on invalid input", async () => {
    const res = await deleteIngredient("");
    expect(res).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // getIngredients – empty result
  test("getIngredients handles empty result and logs debug", async () => {
    (prisma.ingredient.findMany as jest.Mock).mockResolvedValue([]);

    const res = await getIngredients();
    expect(res).toEqual([]);
    expect(dbLogger.debug).toHaveBeenCalled();
  });

  // updateIngredientName – invalid input
  test("updateIngredientName returns false on missing names", async () => {
    const res = await updateIngredientName("", "");
    expect(res).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });

  // updateIngredientName – update throw
  test("updateIngredientName returns false when update fails", async () => {
    (prisma.ingredient.findUnique as jest.Mock).mockResolvedValue({
      id: 12,
      name: "old",
    });

    (prisma.ingredient.update as jest.Mock).mockRejectedValue(
      new Error("boom")
    );

    const res = await updateIngredientName("old", "new");

    expect(res).toBe(false);
    expect(dbLogger.error).toHaveBeenCalled();
  });
});
