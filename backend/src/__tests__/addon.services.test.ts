import {
  addAddon,
  deleteAddon,
  getAddons,
  updateAddonName,
} from "../db/addon.services";
import { prisma, ensureEntity } from "../db/dbUtils";
import { dbLogger } from "../utils/logger";

jest.mock("../db/dbUtils", () => ({
  ...jest.requireActual("../db/dbUtils"),
  ensureEntity: jest.fn(),
  prisma: {
    addon: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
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

describe("addon.services.ts", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });


  // addAddon
  describe("addAddon", () => {
    test("calls ensureEntity", async () => {
      (ensureEntity as jest.Mock).mockResolvedValue({ id: 1, name: "Chili" });

      await addAddon("Chili");

      expect(ensureEntity).toHaveBeenCalledWith("addon", "Chili");
      expect(dbLogger.info).toHaveBeenCalled();
    });

    test("throws on invalid addon name", async () => {
      await expect(addAddon("")).rejects.toThrow("Failed to add addon");
      expect(dbLogger.error).toHaveBeenCalled();
    });

    test("handles ensureEntity failure", async () => {
      (ensureEntity as jest.Mock).mockRejectedValue(new Error("oops"));

      await expect(addAddon("Chutney")).rejects.toThrow("Failed to add addon");
      expect(dbLogger.error).toHaveBeenCalled();
    });
  });

  // deleteAddon
  describe("deleteAddon", () => {
    test("returns false when addon not found", async () => {
      (prisma.addon.findUnique as jest.Mock).mockResolvedValue(null);

      const result = await deleteAddon("Nothing");

      expect(result).toBe(false);
      expect(dbLogger.warn).toHaveBeenCalled();
    });

    test("deletes when addon exists", async () => {
      (prisma.addon.findUnique as jest.Mock).mockResolvedValue({
        id: 9,
        name: "Extra Cheese",
      });

      const tx = {
        itemAddon: { deleteMany: jest.fn() },
        addon: { delete: jest.fn() },
      };

      (prisma.$transaction as jest.Mock).mockImplementation(async (cb) => cb(tx));

      const result = await deleteAddon("Extra Cheese");

      expect(result).toBe(true);
      expect(tx.itemAddon.deleteMany).toHaveBeenCalledWith({
        where: { addonId: 9 },
      });
      expect(tx.addon.delete).toHaveBeenCalledWith({
        where: { id: 9 },
      });
      expect(dbLogger.info).toHaveBeenCalled();
    });

    test("returns false on invalid input", async () => {
      const result = await deleteAddon("");
      expect(result).toBe(false);
      expect(dbLogger.error).toHaveBeenCalled();
    });

    test("returns false when transaction fails", async () => {
      (prisma.addon.findUnique as jest.Mock).mockResolvedValue({ id: 9 });

      (prisma.$transaction as jest.Mock).mockRejectedValue(
        new Error("tx fail")
      );

      const result = await deleteAddon("Extra Cheese");
      expect(result).toBe(false);
      expect(dbLogger.error).toHaveBeenCalled();
    });
  });

  // getAddons
  describe("getAddons", () => {
    test("returns addon names", async () => {
      (prisma.addon.findMany as jest.Mock).mockResolvedValue([
        { name: "A" },
        { name: "B" },
      ]);

      const result = await getAddons();
      expect(result).toEqual(["A", "B"]);
    });

    test("returns empty array on error", async () => {
      (prisma.addon.findMany as jest.Mock).mockRejectedValue(new Error("fail"));

      const result = await getAddons();
      expect(result).toEqual([]);
      expect(dbLogger.error).toHaveBeenCalled();
    });

    test("handles empty result", async () => {
      (prisma.addon.findMany as jest.Mock).mockResolvedValue([]);

      const result = await getAddons();
      expect(result).toEqual([]);
      expect(dbLogger.debug).toHaveBeenCalled();
    });
  });

  // updateAddonName
  describe("updateAddonName", () => {
    test("returns false when old addon does not exist", async () => {
      (prisma.addon.findUnique as jest.Mock).mockResolvedValue(null);

      const result = await updateAddonName("old", "new");

      expect(result).toBe(false);
      expect(dbLogger.warn).toHaveBeenCalled();
    });

    test("updates addon name", async () => {
      (prisma.addon.findUnique as jest.Mock).mockResolvedValue({
        id: 2,
        name: "old",
      });

      (prisma.addon.update as jest.Mock).mockResolvedValue({
        id: 2,
        name: "new",
      });

      const result = await updateAddonName("old", "new");

      expect(result).toBe(true);
      expect(prisma.addon.update).toHaveBeenCalledWith({
        where: { id: 2 },
        data: { name: "new" },
      });
    });

    test("returns false on missing names", async () => {
      const result = await updateAddonName("", "");
      expect(result).toBe(false);
      expect(dbLogger.error).toHaveBeenCalled();
    });

    test("returns false when update fails", async () => {
      (prisma.addon.findUnique as jest.Mock).mockResolvedValue({ id: 3 });

      (prisma.addon.update as jest.Mock).mockRejectedValue(new Error("boom"));

      const result = await updateAddonName("old", "new");

      expect(result).toBe(false);
      expect(dbLogger.error).toHaveBeenCalled();
    });
  });
});
