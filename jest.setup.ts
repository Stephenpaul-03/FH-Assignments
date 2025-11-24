// jest.setup.ts

jest.mock("./src/db/dbUtils", () => {
  // real implementation loaded INSIDE mock factory (no ReferenceError)
  const realDb = jest.requireActual("./src/db/dbUtils");

  const mockPrisma = {
    addon: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      create: jest.fn(),
      delete: jest.fn(),
    },
    ingredient: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      create: jest.fn(),
      delete: jest.fn(),
    },
    category: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      create: jest.fn(),
      delete: jest.fn(),
    },
    subcategory: {
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
      create: jest.fn(),
      delete: jest.fn(),
    },
    item: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
    itemIngredient: { deleteMany: jest.fn(), create: jest.fn() },
    itemAddon: { deleteMany: jest.fn(), create: jest.fn() },
    $transaction: jest.fn(),
  };

  return {
    ...realDb,
    prisma: mockPrisma,
    ensureEntity: jest.fn(),
    ensureCategory: jest.fn(),
    ensureSubcategory: jest.fn(),
    linkIngredientsToItem: jest.fn(),
    linkAddonsToItem: jest.fn(),
    deleteItemRelations: jest.fn(),
    fullItemInclude: realDb.fullItemInclude,
    mapItemRecord: realDb.mapItemRecord,
  };
});

// mock logger
jest.mock("./src/utils/logger", () => ({
  dbLogger: {
    info: jest.fn(),
    debug: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  },
}));
