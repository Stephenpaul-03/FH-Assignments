import inquirer from "inquirer";
import {
  getAllItems,
  deleteItemById,
  updateItemCategory,
  updateItemSubcategory,
} from "../db/item.services";
import { getAddons, deleteAddon } from "../db/addon.services";
import { getCategories, deleteCategory } from "../db/categories.services";
import { getIngredients, deleteIngredient } from "../db/ingredients.services";
import { deleteSubcategory } from "../db/subcategory.services";
import { cliLogger } from "../utils/logger";

// -------------------- DELETE ITEM --------------------

export const promptDeleteItem = async (): Promise<void> => {
  try {
    const items = await getAllItems();

    if (items.length === 0) {
      console.log("No items available to delete.");
      return;
    }

    const { id } = await inquirer.prompt([
      {
        type: "list",
        name: "id",
        message: "Select the Item to delete:",
        choices: items.map((item) => ({
          name: `${item.name} (ID: ${item.id})`,
          value: item.id,
        })),
        loop: false,
      },
    ]);

    const isDeleted = await deleteItemById(id);

    if (isDeleted) {
      cliLogger.info(`CLI: Deleted item with ID ${id}`);
      console.log(`Item with ID ${id} has been deleted.`);
    } else {
      cliLogger.warn(`CLI: Tried to delete nonexistent item ID ${id}`);
      console.log(`Item with ID ${id} not found.`);
    }
  } catch (error) {
    cliLogger.error("Error deleting item:", { error });
    console.error("Error deleting item:", error);
  }
};

// -------------------- DELETE CATEGORY --------------------

export const promptDeleteCategory = async (): Promise<void> => {
  try {
    const categories = await getCategories();

    if (categories.length === 0) {
      console.log("No categories available to delete.");
      return;
    }

    const { categoryName } = await inquirer.prompt([
      {
        type: "list",
        name: "categoryName",
        message: "Select the category to delete:",
        choices: categories.map((c) => c.name),
        loop: false,
      },
    ]);

    const items = await getAllItems();
    const itemsInCategory = items.filter(
      (item) => item.category === categoryName
    );

    if (itemsInCategory.length > 0) {
      const { action } = await inquirer.prompt([
        {
          type: "list",
          name: "action",
          message: `Category "${categoryName}" has ${itemsInCategory.length} items. What would you like to do with them?`,
          choices: [
            "Delete all items in this category",
            "Move items to another category",
          ],
          loop: false,
        },
      ]);

      if (action === "Move items to another category") {
        const otherCategories = categories.filter(
          (c) => c.name !== categoryName
        );

        if (otherCategories.length === 0) {
          console.log("No other categories available to move items to.");
          return;
        }

        const { targetCategory } = await inquirer.prompt([
          {
            type: "list",
            name: "targetCategory",
            message: "Select the category to move items to:",
            choices: otherCategories.map((c) => c.name),
            loop: false,
          },
        ]);

        for (const item of itemsInCategory) {
          await updateItemCategory(item.id, targetCategory);
        }

        cliLogger.info(
          `CLI: Moved ${itemsInCategory.length} items from category "${categoryName}" to "${targetCategory}"`
        );
        console.log(
          `Moved ${itemsInCategory.length} items to category "${targetCategory}".`
        );
      } else {
        for (const item of itemsInCategory) {
          await deleteItemById(item.id);
        }

        cliLogger.info(
          `CLI: Deleted ${itemsInCategory.length} items from category "${categoryName}"`
        );
        console.log(
          `Deleted ${itemsInCategory.length} items in category "${categoryName}".`
        );
      }
    }

    const isDeleted = await deleteCategory(categoryName);
    if (isDeleted) {
      cliLogger.info(`CLI: Deleted category "${categoryName}"`);
      console.log(`Category "${categoryName}" has been deleted.`);
    } else {
      cliLogger.warn(`CLI: Tried to delete nonexistent category "${categoryName}"`);
      console.log(`Category "${categoryName}" not found.`);
    }
  } catch (error) {
    cliLogger.error("Error deleting category:", { error });
    console.error("Error deleting category:", error);
  }
};

// -------------------- DELETE SUBCATEGORY --------------------

export const promptDeleteSubcategory = async (): Promise<void> => {
  try {
    const categories = await getCategories();

    if (categories.length === 0) {
      console.log("No categories found. Please create one first.");
      return;
    }

    const { categoryName } = await inquirer.prompt([
      {
        type: "list",
        name: "categoryName",
        message: "Select the category:",
        choices: categories.map((c) => c.name),
        loop: false,
      },
    ]);

    const selectedCategory = categories.find((c) => c.name === categoryName);

    if (!selectedCategory || selectedCategory.subcategories.length === 0) {
      console.log(`Category "${categoryName}" has no subcategories.`);
      return;
    }

    const { subcategoryName } = await inquirer.prompt([
      {
        type: "list",
        name: "subcategoryName",
        message: "Select the subcategory to delete:",
        choices: selectedCategory.subcategories.map((s) => s.name),
        loop: false,
      },
    ]);

    const items = await getAllItems();
    const itemsInSubcategory = items.filter(
      (item) =>
        item.category === categoryName && item.subcategory === subcategoryName
    );

    if (itemsInSubcategory.length > 0) {
      const { action } = await inquirer.prompt([
        {
          type: "list",
          name: "action",
          message: `Subcategory "${subcategoryName}" has ${itemsInSubcategory.length} items. What would you like to do with them?`,
          choices: [
            "Delete all items in this subcategory",
            "Move items to another subcategory",
          ],
          loop: false,
        },
      ]);

      if (action === "Move items to another subcategory") {
        const otherSubs = selectedCategory.subcategories.filter(
          (s) => s.name !== subcategoryName
        );

        if (otherSubs.length === 0) {
          console.log("No other subcategories available to move items to.");
          return;
        }

        const { targetSubcategory } = await inquirer.prompt([
          {
            type: "list",
            name: "targetSubcategory",
            message: "Select the subcategory to move items to:",
            choices: otherSubs.map((s) => s.name),
            loop: false,
          },
        ]);

        for (const item of itemsInSubcategory) {
          await updateItemSubcategory(item.id, targetSubcategory);
        }

        cliLogger.info(
          `CLI: Moved ${itemsInSubcategory.length} items from subcategory "${subcategoryName}" to "${targetSubcategory}" under category "${categoryName}"`
        );
        console.log(
          `Moved ${itemsInSubcategory.length} items to subcategory "${targetSubcategory}".`
        );
      } else {
        for (const item of itemsInSubcategory) {
          await deleteItemById(item.id);
        }

        cliLogger.info(
          `CLI: Deleted ${itemsInSubcategory.length} items in subcategory "${subcategoryName}" under "${categoryName}"`
        );
        console.log(
          `Deleted ${itemsInSubcategory.length} items in subcategory "${subcategoryName}".`
        );
      }
    }

    const isDeleted = await deleteSubcategory(categoryName, subcategoryName);
    if (isDeleted) {
      cliLogger.info(
        `CLI: Deleted subcategory "${subcategoryName}" under "${categoryName}"`
      );
      console.log(`Subcategory "${subcategoryName}" has been deleted.`);
    } else {
      cliLogger.warn(
        `CLI: Tried to delete nonexistent subcategory "${subcategoryName}" under "${categoryName}"`
      );
      console.log(`Subcategory "${subcategoryName}" not found.`);
    }
  } catch (error) {
    cliLogger.error("Error deleting subcategory:", { error });
    console.error("Error deleting subcategory:", error);
  }
};

// -------------------- DELETE ADDON --------------------

export const promptDeleteAddon = async (): Promise<void> => {
  try {
    const addons = await getAddons();

    if (addons.length === 0) {
      console.log("No addons available to delete.");
      return;
    }

    const { addon } = await inquirer.prompt([
      {
        type: "list",
        name: "addon",
        message: "Select an addon to delete:",
        choices: addons,
        loop: false,
      },
    ]);

    const isDeleted = await deleteAddon(addon);

    if (isDeleted) {
      cliLogger.info(`CLI: Deleted addon "${addon}"`);
      console.log(`Addon "${addon}" has been deleted.`);
    } else {
      cliLogger.warn(`CLI: Tried to delete nonexistent addon "${addon}"`);
      console.log(`Addon "${addon}" not found.`);
    }
  } catch (error) {
    cliLogger.error("Error deleting addon:", { error });
    console.error("Error deleting addon:", error);
  }
};

// -------------------- DELETE INGREDIENT --------------------

export const promptDeleteIngredient = async (): Promise<void> => {
  try {
    const ingredients = await getIngredients();

    if (ingredients.length === 0) {
      console.log("No ingredients available to delete.");
      return;
    }

    const { ingredient } = await inquirer.prompt([
      {
        type: "list",
        name: "ingredient",
        message: "Select an ingredient to delete:",
        choices: ingredients,
        loop: false,
      },
    ]);

    const isDeleted = await deleteIngredient(ingredient);

    if (isDeleted) {
      cliLogger.info(`CLI: Deleted ingredient "${ingredient}"`);
      console.log(`Ingredient "${ingredient}" has been deleted.`);
    } else {
      cliLogger.warn(`CLI: Tried to delete nonexistent ingredient "${ingredient}"`);
      console.log(`Ingredient "${ingredient}" not found.`);
    }
  } catch (error) {
    cliLogger.error("Error deleting ingredient:", { error });
    console.error("Error deleting ingredient:", error);
  }
};

// -------------------- MAIN DELETE MENU --------------------

export const promptDeleteMenu = async (): Promise<void> => {
  try {
    const { action } = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message: "What would you like to delete?",
        choices: [
          "Delete an item",
          "Delete a category",
          "Delete a subcategory",
          "Delete an addon",
          "Delete an ingredient",
          "Exit",
        ],
        loop: false,
      },
    ]);

    switch (action) {
      case "Delete an item":
        await promptDeleteItem();
        break;
      case "Delete a category":
        await promptDeleteCategory();
        break;
      case "Delete a subcategory":
        await promptDeleteSubcategory();
        break;
      case "Delete an addon":
        await promptDeleteAddon();
        break;
      case "Delete an ingredient":
        await promptDeleteIngredient();
        break;
      case "Exit":
        cliLogger.info("CLI: Exited delete menu");
        console.log("Returning to home menu...");
        break;
      default:
        cliLogger.warn("CLI: Invalid option selected in delete menu");
        console.log("Invalid option.");
        break;
    }
  } catch (error) {
    cliLogger.error("Error in delete menu:", { error });
    console.error("Error in delete menu:", error);
  }
};
