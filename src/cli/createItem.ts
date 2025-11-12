import inquirer from "inquirer";
import { Item, NewItem } from "../db/dbUtils";
import { addItem, getItemById } from "../db/item.services";
import { addCategory, getCategories } from "../db/categories.services";
import { addSubcategory } from "../db/subcategory.services";
import { addIngredient, getIngredients } from "../db/ingredients.services";
import { addAddon, getAddons } from "../db/addon.services";
import { cliLogger } from "../utils/logger";

// -------------------- PROMPTS --------------------

export const promptCreateCategory = async (): Promise<string> => {
  try {
    const { category } = await inquirer.prompt([
      { type: "input", name: "category", message: "Enter new category name:" },
    ]);

    await addCategory(category);
    cliLogger.info(`CLI: Created category "${category}"`);
    console.log(`Category "${category}" created.`);
    return category;
  } catch (err) {
    cliLogger.error("Error creating category:", { error: err });
    throw err;
  }
};

export const promptCreateSubcategory = async (
  category?: string
): Promise<string | undefined> => {
  try {
    let selectedCategory = category;
    const categories = await getCategories();

    if (!selectedCategory) {
      if (categories.length === 0) {
        console.log("No categories found. Please create one first.");
        selectedCategory = await promptCreateCategory();
      } else {
        const { chosenCategory } = await inquirer.prompt([
          {
            type: "list",
            name: "chosenCategory",
            message: "Select category for subcategory:",
            choices: categories.map((c) => c.name),
            loop: false,
          },
        ]);
        selectedCategory = chosenCategory;
      }
    }

    const { subcategory } = await inquirer.prompt([
      {
        type: "input",
        name: "subcategory",
        message: "Enter new subcategory name:",
      },
    ]);

    await addSubcategory(selectedCategory!, subcategory);
    cliLogger.info(
      `CLI: Added subcategory "${subcategory}" to category "${selectedCategory}"`
    );
    console.log(`Subcategory "${subcategory}" added to "${selectedCategory}".`);
    return subcategory;
  } catch (err) {
    cliLogger.error("Error creating subcategory:", { error: err });
    throw err;
  }
};

export const promptCreateAddon = async (): Promise<string> => {
  try {
    const { addon } = await inquirer.prompt([
      { type: "input", name: "addon", message: "Enter new addon name:" },
    ]);

    await addAddon(addon);
    cliLogger.info(`CLI: Created addon "${addon}"`);
    console.log(`Addon "${addon}" created.`);
    return addon;
  } catch (err) {
    cliLogger.error("Error creating addon:", { error: err });
    throw err;
  }
};

// -------------------- ITEM CREATION --------------------

export const promptCreateItem = async (): Promise<void> => {
  try {
    const categories = await getCategories();

    const answers = await inquirer.prompt([
      { type: "input", name: "name", message: "Enter item name:" },
      { type: "input", name: "desc", message: "Enter description:" },
      { type: "number", name: "cost", message: "Enter cost:" },
      {
        type: "list",
        name: "category",
        message: "Select a category:",
        choices: [...categories.map((c) => c.name), "Add a new category"],
        loop: false,
      },
    ]);

    let selectedCategory = answers.category;
    if (selectedCategory === "Add a new category") {
      selectedCategory = await promptCreateCategory();
    }

    const categoryObj = categories.find((c) => c.name === selectedCategory);
    const availableSubcategories =
      categoryObj?.subcategories?.map((s) => s.name) || [];

    let subcategory: string | undefined;

    if (availableSubcategories.length > 0) {
      const { choice } = await inquirer.prompt([
        {
          type: "list",
          name: "choice",
          message: "Select a subcategory (or none):",
          choices: ["None", ...availableSubcategories, "Add a new subcategory"],
          loop: false,
        },
      ]);

      if (choice === "Add a new subcategory") {
        subcategory = await promptCreateSubcategory(selectedCategory);
      } else if (choice !== "None") {
        subcategory = choice;
      }
    } else {
      const { sub } = await inquirer.prompt([
        {
          type: "input",
          name: "sub",
          message: "Enter subcategory (leave empty for none):",
        },
      ]);

      if (sub.trim()) {
        await addSubcategory(selectedCategory, sub.trim());
        subcategory = sub.trim();
      }
    }

    const { isVeg } = await inquirer.prompt([
      {
        type: "confirm",
        name: "isVeg",
        message: "Is this a vegetarian item?",
        default: true,
      },
    ]);

    // -------------------- INGREDIENTS --------------------
    const ingredientsList = await getIngredients();
    const selectedIngredients: string[] = [];

    while (true) {
      const { ingredient } = await inquirer.prompt([
        {
          type: "list",
          name: "ingredient",
          message: "Select an ingredient (or Add new / Done):",
          choices: [...ingredientsList, "Add a new ingredient", "Done"],
          loop: false,
        },
      ]);

      if (ingredient === "Done") break;
      if (ingredient === "Add a new ingredient") {
        const { newIngredient } = await inquirer.prompt([
          {
            type: "input",
            name: "newIngredient",
            message: "Enter new ingredient name:",
          },
        ]);
        await addIngredient(newIngredient);
        ingredientsList.push(newIngredient);
        selectedIngredients.push(newIngredient);
      } else {
        selectedIngredients.push(ingredient);
      }
    }

    // -------------------- ADDONS --------------------
    const addonsList = await getAddons();
    const selectedAddons: string[] = [];

    while (true) {
      const { addon } = await inquirer.prompt([
        {
          type: "list",
          name: "addon",
          message: "Select an addon (or Add new / Done):",
          choices: [...addonsList, "Add a new addon", "Done"],
          loop: false,
        },
      ]);

      if (addon === "Done") break;
      if (addon === "Add a new addon") {
        const { newAddon } = await inquirer.prompt([
          { type: "input", name: "newAddon", message: "Enter new addon name:" },
        ]);
        await addAddon(newAddon);
        addonsList.push(newAddon);
        selectedAddons.push(newAddon);
      } else {
        selectedAddons.push(addon);
      }
    }

    // -------------------- CREATE ITEM --------------------
    const newItem: NewItem = {
      name: answers.name,
      desc: answers.desc,
      cost: answers.cost,
      category: selectedCategory,
      subcategory,
      isVeg,
      ingredients: selectedIngredients,
      addons: selectedAddons,
    };

    await addItem(newItem);
    cliLogger.info(`CLI: Created item "${newItem.name}"`);
    console.log(`Item "${newItem.name}" added successfully!`);
  } catch (error) {
    cliLogger.error("Error creating item:", { error });
    console.error("Error creating item:", error);
  }
};

// -------------------- CREATE MENU --------------------

export const promptCreateMenu = async (): Promise<void> => {
  try {
    const { action } = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message: "What would you like to create?",
        choices: ["Item", "Category", "Subcategory", "Addon", "Exit"],
        loop: false,
      },
    ]);

    switch (action) {
      case "Item":
        await promptCreateItem();
        break;
      case "Category":
        await promptCreateCategory();
        break;
      case "Subcategory":
        await promptCreateSubcategory();
        break;
      case "Addon":
        await promptCreateAddon();
        break;
      case "Exit":
        cliLogger.info("CLI: User exited create menu");
        console.log("Returning to home menu...");
        break;
      default:
        cliLogger.warn("CLI: Invalid option selected in create menu");
        console.log("Invalid option.");
        break;
    }
  } catch (error) {
    cliLogger.error("Error in create menu:", { error });
    console.log("Error in create menu:", error);
  }
};
