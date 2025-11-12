import { ensureEntity, prisma } from "./dbUtils";
import { dbLogger } from "../utils/logger";

export const addIngredient = async (ingredient: string): Promise<void> => {
  try {
    if (!ingredient || typeof ingredient !== "string") {
      throw new Error("Invalid ingredient name provided");
    }

    await ensureEntity("ingredient", ingredient);
    dbLogger.info(`Ingredient added successfully: ${ingredient}`);
  } catch (err) {
    dbLogger.error(`Error adding ingredient "${ingredient}":`, { error: err });
    throw new Error("Failed to add ingredient");
  }
};

export const deleteIngredient = async (ingredient: string): Promise<boolean> => {
  try {
    if (!ingredient || typeof ingredient !== "string") {
      throw new Error("Invalid ingredient name provided");
    }

    const existing = await prisma.ingredient.findUnique({
      where: { name: ingredient },
    });

    if (!existing) {
      dbLogger.warn(`Ingredient "${ingredient}" not found`);
      return false;
    }

    await prisma.$transaction(async (tx) => {
      await tx.itemIngredient.deleteMany({
        where: { ingredientId: existing.id },
      });
      await tx.ingredient.delete({
        where: { id: existing.id },
      });
    });

    dbLogger.info(`Ingredient deleted successfully: ${ingredient}`);
    return true;
  } catch (err) {
    dbLogger.error(`Error deleting ingredient "${ingredient}":`, { error: err });
    return false;
  }
};

export const getIngredients = async (): Promise<string[]> => {
  try {
    const ingredients = await prisma.ingredient.findMany();
    dbLogger.debug(`Fetched ${ingredients.length} ingredients`);
    return ingredients.map((i) => i.name);
  } catch (err) {
    dbLogger.error("Error fetching ingredients:", { error: err });
    return [];
  }
};

export const updateIngredientName = async (
  oldName: string,
  newName: string
): Promise<boolean> => {
  try {
    if (!oldName || !newName) {
      throw new Error("Both old and new ingredient names must be provided");
    }

    const ingredient = await prisma.ingredient.findUnique({
      where: { name: oldName },
    });

    if (!ingredient) {
      dbLogger.warn(`Ingredient "${oldName}" not found`);
      return false;
    }

    await prisma.ingredient.update({
      where: { id: ingredient.id },
      data: { name: newName },
    });

    dbLogger.info(
      `Ingredient name updated from "${oldName}" to "${newName}"`
    );
    return true;
  } catch (err) {
    dbLogger.error(
      `Error updating ingredient name from "${oldName}" to "${newName}":`,
      { error: err }
    );
    return false;
  }
};
