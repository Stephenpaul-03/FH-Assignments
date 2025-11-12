import inquirer from "inquirer";
import { getIngredients,updateIngredientName } from "../db/ingredients.services";
import { getAddons,updateAddonName } from "../db/addon.services";
import { getCategories,updateCategoryName} from "../db/categories.services";
import { updateSubcategoryName } from "../db/subcategory.services";
import { getAllItems,updateItemById } from "../db/item.services";

// -------------------- UPDATE ITEM --------------------
export const promptUpdateItem = async (): Promise<void> => {
  try {
    const items = await getAllItems();

    if (items.length === 0) {
      console.log("No items available to update.");
      return;
    }

    const { id } = await inquirer.prompt([
      {
        type: "list",
        name: "id",
        message: "Select the item to update:",
        choices: items.map((item) => ({
          name: `${item.name} (ID: ${item.id})`,
          value: item.id,
        })),
        loop: false,
      },
    ]);

    const item = items.find((i) => i.id === id);
    if (!item) {
      console.log("Item not found.");
      return;
    }

    const updated = await inquirer.prompt([
      { type: "input", name: "name", message: "New name:", default: item.name },
      {
        type: "input",
        name: "desc",
        message: "New description:",
        default: item.desc,
      },
      {
        type: "number",
        name: "cost",
        message: "New cost:",
        default: item.cost,
        validate: (value: any) =>
          !isNaN(value) && value >= 0 ? true : "Enter a valid number.",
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
        default: item.subcategory,
      },
    ]);

    const ingredientsList = await getIngredients();
    const { ingredients } = await inquirer.prompt([
      {
        type: "checkbox",
        name: "ingredients",
        message: "Select ingredients:",
        choices: ingredientsList.sort((a, b) => a.localeCompare(b)),
        default: item.ingredients,
        pageSize: 10,
        loop: false,
      },
    ]);

    const addonsList = await getAddons();
    const { addons } = await inquirer.prompt([
      {
        type: "checkbox",
        name: "addons",
        message: "Select addons:",
        choices: addonsList.sort((a, b) => a.localeCompare(b)),
        default: item.addons,
        pageSize: 10,
        loop: false,
      },
    ]);

    const finalUpdate = { ...updated, ingredients, addons };
    const success = await updateItemById(id, finalUpdate);
    console.log(
      success ? "Item updated successfully." : "Failed to update item."
    );
  } catch (error) {
    console.error("Error updating item:", error);
  }
};

// -------------------- UPDATE CATEGORY --------------------
export const promptUpdateCategory = async (): Promise<void> => {
  try {
    const categories = await getCategories();

    if (categories.length === 0) {
      console.log("No categories available to update.");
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
        message: `Enter new name for category "${oldCategory}":`,
      },
    ]);

    const success = await updateCategoryName(oldCategory, newCategory);
    console.log(
      success ? "Category renamed successfully." : "Failed to rename category."
    );
  } catch (error) {
    console.error("Error updating category:", error);
  }
};

// -------------------- UPDATE SUBCATEGORY --------------------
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

    const selectedCategory = categories.find((c) => c.name === categoryName);

    if (!selectedCategory || selectedCategory.subcategories.length === 0) {
      console.log(`Category "${categoryName}" has no subcategories.`);
      return;
    }

    const { oldSubcategory } = await inquirer.prompt([
      {
        type: "list",
        name: "oldSubcategory",
        message: "Select subcategory to rename:",
        choices: selectedCategory.subcategories.map((s) => s.name),
        loop: false,
      },
    ]);

    const { newSubcategory } = await inquirer.prompt([
      {
        type: "input",
        name: "newSubcategory",
        message: `Enter new name for subcategory "${oldSubcategory}":`,
      },
    ]);

    const success = await updateSubcategoryName(
      categoryName,
      oldSubcategory,
      newSubcategory
    );
    console.log(
      success
        ? "Subcategory renamed successfully."
        : "Failed to rename subcategory."
    );
  } catch (error) {
    console.error("Error updating subcategory:", error);
  }
};

// -------------------- UPDATE INGREDIENT --------------------
export const promptUpdateIngredient = async (): Promise<void> => {
  try {
    const ingredients = await getIngredients();

    if (ingredients.length === 0) {
      console.log("No ingredients available to update.");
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
        message: `Enter new name for ingredient "${oldIngredient}":`,
      },
    ]);

    const success = await updateIngredientName(oldIngredient, newIngredient);
    console.log(
      success
        ? "Ingredient renamed successfully."
        : "Failed to rename ingredient."
    );
  } catch (error) {
    console.error("Error updating ingredient:", error);
  }
};

// -------------------- UPDATE ADDON --------------------
export const promptUpdateAddon = async (): Promise<void> => {
  try {
    const addons = await getAddons();

    if (addons.length === 0) {
      console.log("No addons available to update.");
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
        message: `Enter new name for addon "${oldAddon}":`,
      },
    ]);

    const success = await updateAddonName(oldAddon, newAddon);
    console.log(
      success ? "Addon renamed successfully." : "Failed to rename addon."
    );
  } catch (error) {
    console.error("Error updating addon:", error);
  }
};

// -------------------- UPDATE MENU --------------------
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
        console.log("Returning to home.");
        break;
      default:
        console.log("Invalid option.");
        break;
    }
  } catch (error) {
    console.error("Error in update menu:", error);
  }
};
