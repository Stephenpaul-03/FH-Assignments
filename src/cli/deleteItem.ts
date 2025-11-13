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

import { cliNonEmptyString, cliIdSchema } from "../zod/cli/cli.common.schema";

// DELETE ITEM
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
        message: "Select the item to delete:",
        choices: items.map((item) => ({
          name: `${item.name} (ID: ${item.id})`,
          value: item.id,
        })),
        loop: false,
      },
    ]);

    const parsed = cliIdSchema.safeParse(id);
    if (!parsed.success) {
      console.log("Invalid item ID.");
      return;
    }

    const isDeleted = await deleteItemById(parsed.data);

    if (isDeleted) {
      cliLogger.info(`CLI: Deleted item ${parsed.data}`);
      console.log(`Item ${parsed.data} deleted.`);
    } else {
      cliLogger.warn(`CLI: Tried to delete nonexistent item ${parsed.data}`);
      console.log("Item not found.");
    }
  } catch (error) {
    cliLogger.error("Error deleting item:", { error });
    console.error("Error deleting item:", error);
  }
};

// DELETE CATEGORY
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
        message: "Select category to delete:",
        choices: categories.map((c) => c.name),
        loop: false,
      },
    ]);

    const parsedCategory = cliNonEmptyString.safeParse(categoryName);
    if (!parsedCategory.success) {
      console.log("Invalid category name.");
      return;
    }

    const items = await getAllItems();
    const itemsInCategory = items.filter(
      (item) => item.category === parsedCategory.data
    );

    if (itemsInCategory.length > 0) {
      const { action } = await inquirer.prompt([
        {
          type: "list",
          name: "action",
          message: `"${parsedCategory.data}" contains ${itemsInCategory.length} items.`,
          choices: ["Delete all items", "Move items to another category"],
          loop: false,
        },
      ]);

      if (action === "Move items to another category") {
        const otherCategories = categories.filter(
          (c) => c.name !== parsedCategory.data
        );

        if (otherCategories.length === 0) {
          console.log("No other categories available.");
          return;
        }

        const { targetCategory } = await inquirer.prompt([
          {
            type: "list",
            name: "targetCategory",
            message: "Select the destination category:",
            choices: otherCategories.map((c) => c.name),
            loop: false,
          },
        ]);

        const parsedTarget = cliNonEmptyString.safeParse(targetCategory);
        if (!parsedTarget.success) {
          console.log("Invalid target category.");
          return;
        }

        for (const item of itemsInCategory) {
          await updateItemCategory(item.id, parsedTarget.data);
        }

        cliLogger.info(
          `CLI: Moved ${itemsInCategory.length} items from "${parsedCategory.data}" to "${parsedTarget.data}"`
        );

        console.log(
          `Moved ${itemsInCategory.length} items to "${parsedTarget.data}".`
        );
      } else {
        for (const item of itemsInCategory) {
          await deleteItemById(item.id);
        }

        cliLogger.info(
          `CLI: Deleted ${itemsInCategory.length} items in "${parsedCategory.data}"`
        );

        console.log(
          `Deleted ${itemsInCategory.length} items in "${parsedCategory.data}".`
        );
      }
    }

    const isDeleted = await deleteCategory(parsedCategory.data);

    if (isDeleted) {
      cliLogger.info(`CLI: Deleted category "${parsedCategory.data}"`);
      console.log(`Category "${parsedCategory.data}" deleted.`);
    } else {
      cliLogger.warn(
        `CLI: Tried to delete nonexistent category "${parsedCategory.data}"`
      );
      console.log("Category not found.");
    }
  } catch (error) {
    cliLogger.error("Error deleting category:", { error });
    console.error("Error deleting category:", error);
  }
};

// DELETE SUBCATEGORY
export const promptDeleteSubcategory = async (): Promise<void> => {
  try {
    const categories = await getCategories();
    if (categories.length === 0) {
      console.log("No categories exist.");
      return;
    }

    const { categoryName } = await inquirer.prompt([
      {
        type: "list",
        name: "categoryName",
        message: "Pick a category:",
        choices: categories.map((c) => c.name),
      },
    ]);

    const parsedCategory = cliNonEmptyString.safeParse(categoryName);
    if (!parsedCategory.success) {
      console.log("Invalid category name.");
      return;
    }

    const categoryObj = categories.find((c) => c.name === parsedCategory.data);

    if (!categoryObj || categoryObj.subcategories.length === 0) {
      console.log(`"${parsedCategory.data}" has no subcategories.`);
      return;
    }

    const { subcategoryName } = await inquirer.prompt([
      {
        type: "list",
        name: "subcategoryName",
        message: "Pick a subcategory to delete:",
        choices: categoryObj.subcategories.map((s) => s.name),
      },
    ]);

    const parsedSub = cliNonEmptyString.safeParse(subcategoryName);
    if (!parsedSub.success) {
      console.log("Invalid subcategory.");
      return;
    }

    const items = await getAllItems();
    const itemsInSub = items.filter(
      (item) =>
        item.category === parsedCategory.data &&
        item.subcategory === parsedSub.data
    );

    if (itemsInSub.length > 0) {
      const { action } = await inquirer.prompt([
        {
          type: "list",
          name: "action",
          message: `"${parsedSub.data}" contains ${itemsInSub.length} items.`,
          choices: ["Delete items", "Move items to another subcategory"],
        },
      ]);

      if (action === "Move items to another subcategory") {
        const others = categoryObj.subcategories.filter(
          (s) => s.name !== parsedSub.data
        );

        if (others.length === 0) {
          console.log("No other subcategories exist.");
          return;
        }

        const { targetSubcategory } = await inquirer.prompt([
          {
            type: "list",
            name: "targetSubcategory",
            message: "Pick destination subcategory:",
            choices: others.map((s) => s.name),
          },
        ]);

        const parsedTarget = cliNonEmptyString.safeParse(targetSubcategory);
        if (!parsedTarget.success) {
          console.log("Invalid destination name.");
          return;
        }

        for (const item of itemsInSub) {
          await updateItemSubcategory(item.id, parsedTarget.data);
        }

        cliLogger.info(
          `CLI: Moved ${itemsInSub.length} items from "${parsedSub.data}" to "${parsedTarget.data}"`
        );

        console.log(
          `Moved ${itemsInSub.length} items to "${parsedTarget.data}".`
        );
      } else {
        for (const item of itemsInSub) {
          await deleteItemById(item.id);
        }

        cliLogger.info(
          `CLI: Deleted ${itemsInSub.length} items in "${parsedSub.data}"`
        );

        console.log(
          `Deleted ${itemsInSub.length} items in "${parsedSub.data}".`
        );
      }
    }

    const ok = await deleteSubcategory(parsedCategory.data, parsedSub.data);

    if (ok) {
      cliLogger.info(
        `CLI: Deleted subcategory "${parsedSub.data}" under "${parsedCategory.data}"`
      );
      console.log(`Subcategory "${parsedSub.data}" deleted.`);
    } else {
      cliLogger.warn(
        `CLI: Tried to delete nonexistent subcategory "${parsedSub.data}" under "${parsedCategory.data}"`
      );
      console.log("Subcategory not found.");
    }
  } catch (error) {
    cliLogger.error("Error deleting subcategory:", { error });
    console.error("Error deleting subcategory:", error);
  }
};

// DELETE ADDON
export const promptDeleteAddon = async (): Promise<void> => {
  try {
    const addons = await getAddons();
    if (addons.length === 0) {
      console.log("No addons available.");
      return;
    }

    const { addon } = await inquirer.prompt([
      {
        type: "list",
        name: "addon",
        message: "Pick addon:",
        choices: addons,
      },
    ]);

    const parsed = cliNonEmptyString.safeParse(addon);
    if (!parsed.success) {
      console.log("Invalid addon.");
      return;
    }

    const ok = await deleteAddon(parsed.data);

    if (ok) {
      cliLogger.info(`CLI: Deleted addon "${parsed.data}"`);
      console.log(`Addon "${parsed.data}" deleted.`);
    } else {
      cliLogger.warn(`CLI: Tried nonexistent addon "${parsed.data}"`);
      console.log("Addon not found.");
    }
  } catch (error) {
    cliLogger.error("Error deleting addon:", { error });
    console.error("Error deleting addon:", error);
  }
};

// DELETE INGREDIENT
export const promptDeleteIngredient = async (): Promise<void> => {
  try {
    const ingredients = await getIngredients();
    if (ingredients.length === 0) {
      console.log("No ingredients available.");
      return;
    }

    const { ingredient } = await inquirer.prompt([
      {
        type: "list",
        name: "ingredient",
        message: "Pick an ingredient:",
        choices: ingredients,
      },
    ]);

    const parsed = cliNonEmptyString.safeParse(ingredient);
    if (!parsed.success) {
      console.log("Invalid ingredient.");
      return;
    }

    const ok = await deleteIngredient(parsed.data);

    if (ok) {
      cliLogger.info(`CLI: Deleted ingredient "${parsed.data}"`);
      console.log(`Ingredient "${parsed.data}" deleted.`);
    } else {
      cliLogger.warn(`CLI: Tried nonexistent ingredient "${parsed.data}"`);
      console.log("Ingredient not found.");
    }
  } catch (error) {
    cliLogger.error("Error deleting ingredient:", { error });
    console.error("Error deleting ingredient:", error);
  }
};

// MAIN DELETE MENU
export const promptDeleteMenu = async (): Promise<void> => {
  try {
    const { action } = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message: "Choose delete action:",
        choices: [
          "Delete an item",
          "Delete a category",
          "Delete a subcategory",
          "Delete an addon",
          "Delete an ingredient",
          "Exit",
        ],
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
        cliLogger.info("CLI exit delete menu");
        console.log("Returning...");
        break;

      default:
        cliLogger.warn("CLI invalid option in delete menu");
        console.log("Invalid option");
        break;
    }
  } catch (error) {
    cliLogger.error("Error in delete menu:", { error });
    console.error("Error:", error);
  }
};
