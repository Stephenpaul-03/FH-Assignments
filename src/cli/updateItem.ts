import inquirer from "inquirer";
import {
  getIngredients,
  updateIngredientName,
} from "../db/ingredients.services";
import { getAddons, updateAddonName } from "../db/addon.services";
import { getCategories, updateCategoryName } from "../db/categories.services";
import { updateSubcategoryName } from "../db/subcategory.services";
import { getAllItems, updateItemById } from "../db/item.services";
import { cliLogger } from "../utils/logger";
import { cliIdSchema, cliNonEmptyString } from "../zod/cli/cli.common.schema";

// UPDATE ITEM
export const promptUpdateItem = async (): Promise<void> => {
  try {
    const items = await getAllItems();

    if (items.length === 0) {
      console.log("No items available to update.");
      cliLogger.info("CLI: No items found for update");
      return;
    }

    const { id } = await inquirer.prompt([
      {
        type: "list",
        name: "id",
        message: "Select the item to update:",
        choices: items.map((i) => ({
          name: `${i.name} (ID: ${i.id})`,
          value: i.id,
        })),
        loop: false,
      },
    ]);

    const parsedId = cliIdSchema.safeParse(id);
    if (!parsedId.success) {
      console.log("Invalid ID.");
      return;
    }

    const item = items.find((i) => i.id === parsedId.data);
    if (!item) {
      cliLogger.warn(
        `CLI: Tried updating nonexistent item ID ${parsedId.data}`
      );
      console.log("\nItem not found.");
      return;
    }

    // ----------------------------------------------
    // Update base fields
    // ----------------------------------------------
    const updated = await inquirer.prompt([
      {
        type: "input",
        name: "name",
        message: "New name:",
        default: item.name,
      },
      {
        type: "input",
        name: "desc",
        message: "New description:",
        default: item.desc,
      },
      {
        type: "input",
        name: "cost",
        message: "New cost:",
        default: item.cost,
        validate: (value: any) =>
          value === "" || (!isNaN(Number(value)) && Number(value) >= 0)
            ? true
            : "Enter a valid non-negative number.",
      },
      {
        type: "input",
        name: "category",
        message: "New category:",
        default: item.category,
      },
      {
        type: "input",
        name: "subcategory",
        message: "New subcategory:",
        default: item.subcategory || "",
      },
    ]);

    // ----------------------------------------------
    // Ingredients
    // ----------------------------------------------
    const ingredientsList = await getIngredients();
    const { ingredients } = await inquirer.prompt([
      {
        type: "checkbox",
        name: "ingredients",
        message: "Select ingredients:",
        choices: ingredientsList.sort((a, b) => a.localeCompare(b)),
        default: item.ingredients,
        loop: false,
        pageSize: 10,
      },
    ]);

    // ----------------------------------------------
    // Addons
    // ----------------------------------------------
    const addonsList = await getAddons();
    const { addons } = await inquirer.prompt([
      {
        type: "checkbox",
        name: "addons",
        message: "Select addons:",
        choices: addonsList.sort((a, b) => a.localeCompare(b)),
        default: item.addons,
        loop: false,
        pageSize: 10,
      },
    ]);

    // ----------------------------------------------
    // SAFE FINAL UPDATE OBJECT
    // ----------------------------------------------

    // cost: keep original if user pressed Enter
    const costValue =
      updated.cost === "" || updated.cost === undefined || updated.cost === null
        ? item.cost
        : Number(updated.cost);

    const finalUpdate = {
      name: cliNonEmptyString.parse(updated.name.trim()),
      desc: updated.desc?.trim() || "",
      cost: costValue,
      category: cliNonEmptyString.parse(updated.category.trim()),
      subcategory: updated.subcategory?.trim() || null,
      ingredients,
      addons,
    };

    const success = await updateItemById(parsedId.data, finalUpdate);

    if (success) {
      cliLogger.info(`CLI: Updated item "${item.name}" (ID: ${parsedId.data})`);
      console.log("Item updated successfully.");
    } else {
      cliLogger.warn(`CLI: Failed to update item ID ${parsedId.data}`);
      console.log("Failed to update item.");
    }
  } catch (error) {
    cliLogger.error("Error updating item:", { error });
    console.error("Error updating item:", error);
  }
};

// UPDATE CATEGORY
export const promptUpdateCategory = async (): Promise<void> => {
  try {
    const categories = await getCategories();

    if (categories.length === 0) {
      cliLogger.info("CLI: No categories available");
      console.log("No categories available.");
      return;
    }

    const { oldCategory } = await inquirer.prompt([
      {
        type: "list",
        name: "oldCategory",
        message: "Select category to rename:",
        choices: categories.map((c) => c.name),
        loop: false,
      },
    ]);

    const { newCategory } = await inquirer.prompt([
      {
        type: "input",
        name: "newCategory",
        message: `Enter new name for "${oldCategory}":`,
      },
    ]);

    const parsedNew = cliNonEmptyString.safeParse(newCategory);
    if (!parsedNew.success) {
      console.log("Invalid name.");
      return;
    }

    const success = await updateCategoryName(oldCategory, parsedNew.data);

    if (success) {
      cliLogger.info(
        `CLI: Renamed category "${oldCategory}" → "${parsedNew.data}"`
      );
      console.log("Category renamed successfully.");
    } else {
      cliLogger.warn(
        `CLI: Failed renaming category "${oldCategory}" → "${parsedNew.data}"`
      );
      console.log("Failed to rename category.");
    }
  } catch (error) {
    cliLogger.error("Error updating category:", { error });
    console.error("Error:", error);
  }
};

// UPDATE SUBCATEGORY
export const promptUpdateSubcategory = async (): Promise<void> => {
  try {
    const categories = await getCategories();

    if (categories.length === 0) {
      console.log("No categories available.");
      return;
    }

    const { categoryName } = await inquirer.prompt([
      {
        type: "list",
        name: "categoryName",
        message: "Select category:",
        choices: categories.map((c) => c.name),
        loop: false,
      },
    ]);

    const category = categories.find((c) => c.name === categoryName);

    if (!category || category.subcategories.length === 0) {
      console.log(`No subcategories under "${categoryName}".`);
      return;
    }

    const { oldSubcategory } = await inquirer.prompt([
      {
        type: "list",
        name: "oldSubcategory",
        message: "Select subcategory to rename:",
        choices: category.subcategories.map((s) => s.name),
        loop: false,
      },
    ]);

    const { newSubcategory } = await inquirer.prompt([
      {
        type: "input",
        name: "newSubcategory",
        message: `Enter new name for "${oldSubcategory}":`,
      },
    ]);

    const parsedNew = cliNonEmptyString.safeParse(newSubcategory);
    if (!parsedNew.success) {
      console.log("Invalid subcategory name.");
      return;
    }

    const success = await updateSubcategoryName(
      categoryName,
      oldSubcategory,
      parsedNew.data
    );

    if (success) {
      cliLogger.info(
        `CLI: Renamed subcategory "${oldSubcategory}" → "${parsedNew.data}" under "${categoryName}"`
      );
      console.log("Subcategory renamed successfully.");
    } else {
      cliLogger.warn(
        `CLI: Failed renaming "${oldSubcategory}" → "${parsedNew.data}" under "${categoryName}"`
      );
      console.log("Failed to rename subcategory.");
    }
  } catch (error) {
    cliLogger.error("Error updating subcategory:", { error });
    console.error("Error:", error);
  }
};

// UPDATE INGREDIENT
export const promptUpdateIngredient = async (): Promise<void> => {
  try {
    const ingredients = await getIngredients();

    if (ingredients.length === 0) {
      console.log("No ingredients available.");
      return;
    }

    const { oldIngredient } = await inquirer.prompt([
      {
        type: "list",
        name: "oldIngredient",
        message: "Select ingredient to rename:",
        choices: ingredients,
        loop: false,
      },
    ]);

    const { newIngredient } = await inquirer.prompt([
      {
        type: "input",
        name: "newIngredient",
        message: `Enter new name for "${oldIngredient}":`,
      },
    ]);

    const parsedNew = cliNonEmptyString.safeParse(newIngredient);
    if (!parsedNew.success) {
      console.log("Invalid ingredient name.");
      return;
    }

    const success = await updateIngredientName(oldIngredient, parsedNew.data);

    if (success) {
      cliLogger.info(
        `CLI: Renamed ingredient "${oldIngredient}" → "${parsedNew.data}"`
      );
      console.log("Ingredient renamed successfully.");
    } else {
      cliLogger.warn(
        `CLI: Failed to rename ingredient "${oldIngredient}" → "${parsedNew.data}"`
      );
      console.log("Failed to rename ingredient.");
    }
  } catch (error) {
    cliLogger.error("Error updating ingredient:", { error });
    console.error("Error:", error);
  }
};

// UPDATE ADDON
export const promptUpdateAddon = async (): Promise<void> => {
  try {
    const addons = await getAddons();

    if (addons.length === 0) {
      console.log("No addons available.");
      return;
    }

    const { oldAddon } = await inquirer.prompt([
      {
        type: "list",
        name: "oldAddon",
        message: "Select addon to rename:",
        choices: addons,
        loop: false,
      },
    ]);

    const { newAddon } = await inquirer.prompt([
      {
        type: "input",
        name: "newAddon",
        message: `Enter new name for "${oldAddon}":`,
      },
    ]);

    const parsedNew = cliNonEmptyString.safeParse(newAddon);
    if (!parsedNew.success) {
      console.log("Invalid addon name.");
      return;
    }

    const success = await updateAddonName(oldAddon, parsedNew.data);

    if (success) {
      cliLogger.info(`CLI: Renamed addon "${oldAddon}" → "${parsedNew.data}"`);
      console.log("Addon renamed successfully.");
    } else {
      cliLogger.warn(
        `CLI: Failed to rename addon "${oldAddon}" → "${parsedNew.data}"`
      );
      console.log("Failed to rename addon.");
    }
  } catch (error) {
    cliLogger.error("Error updating addon:", { error });
    console.error("Error:", error);
  }
};

// UPDATE MENU
export const promptUpdateMenu = async (): Promise<void> => {
  try {
    const { action } = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message: "What would you like to update?",
        choices: [
          "Update an item",
          "Update a category name",
          "Update a subcategory name",
          "Update an ingredient name",
          "Update an addon name",
          "Exit",
        ],
        loop: false,
      },
    ]);

    switch (action) {
      case "Update an item":
        await promptUpdateItem();
        break;

      case "Update a category name":
        await promptUpdateCategory();
        break;

      case "Update a subcategory name":
        await promptUpdateSubcategory();
        break;

      case "Update an ingredient name":
        await promptUpdateIngredient();
        break;

      case "Update an addon name":
        await promptUpdateAddon();
        break;

      case "Exit":
        cliLogger.info("CLI: Exited update menu");
        console.log("Returning to home.");
        break;

      default:
        cliLogger.warn("CLI: Invalid update menu option");
        console.log("Invalid option.");
        break;
    }
  } catch (error) {
    cliLogger.error("Error in update menu:", { error });
    console.error("Error:", error);
  }
};
