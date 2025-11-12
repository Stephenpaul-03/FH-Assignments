import { ensureEntity, prisma } from "./dbUtils";

export const addIngredient = async (ingredient: string): Promise<void> => {
  try {
    if (!ingredient || typeof ingredient !== "string") {
      throw new Error("Invalid ingredient name provided");
    }

    await ensureEntity("ingredient", ingredient);
  } catch (err) {
    console.error(`Error adding ingredient "${ingredient}":`, err);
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
      console.warn(`Ingredient "${ingredient}" not found`);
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

    return true;
  } catch (err) {
    console.error(`Error deleting ingredient "${ingredient}":`, err);
    return false;
  }
};

export const getIngredients = async (): Promise<string[]> => {
  try {
    const ingredients = await prisma.ingredient.findMany();
    return ingredients.map((i) => i.name);
  } catch (err) {
    console.error("Error fetching ingredients:", err);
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
      console.warn(`Ingredient "${oldName}" not found`);
      return false;
    }

    await prisma.ingredient.update({
      where: { id: ingredient.id },
      data: { name: newName },
    });

    return true;
  } catch (err) {
    console.error(
      `Error updating ingredient name from "${oldName}" to "${newName}":`,
      err
    );
    return false;
  }
};
