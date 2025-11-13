import inquirer from "inquirer";
import { NewItem } from "../db/dbUtils";

import { addItem } from "../db/item.services";
import { addCategory, getCategories } from "../db/categories.services";
import { addSubcategory } from "../db/subcategory.services";

import { addIngredient, getIngredients } from "../db/ingredients.services";
import { addAddon, getAddons } from "../db/addon.services";

import { cliLogger } from "../utils/logger";

import { cliCreateItemSchema } from "../zod/cli/cli.item.schema";

import { nonEmptyStringSchema } from "../zod/cli/cli.common.schema";

// CATEGORY
export const promptCreateCategory = async (): Promise<string> => {
  try {
    const { category } = await inquirer.prompt([
      { type: "input", name: "category", message: "Enter new category name:" },
    ]);

    const parsed = nonEmptyStringSchema.safeParse(category);
    if (!parsed.success) {
      console.log("Invalid category name.");
      return "";
    }

    await addCategory(parsed.data);
    cliLogger.info(`CLI: Created category "${parsed.data}"`);
    console.log(`Category "${parsed.data}" created.`);
    return parsed.data;
  } catch (err) {
    cliLogger.error("Error creating category:", { error: err });
    throw err;
  }
};

// SUBCATEGORY
export const promptCreateSubcategory = async (
  category?: string
): Promise<string | undefined> => {
  try {
    let selectedCategory = category;
    const categories = await getCategories();

    if (!selectedCategory) {
      if (categories.length === 0) {
        console.log("No categories found. Creating one.");
        selectedCategory = await promptCreateCategory();
      } else {
        const { chosenCategory } = await inquirer.prompt([
          {
            type: "list",
            name: "chosenCategory",
            message: "Pick category:",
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

    const parsed = nonEmptyStringSchema.safeParse(subcategory);
    if (!parsed.success) {
      console.log("Invalid subcategory name.");
      return undefined;
    }

    await addSubcategory(selectedCategory!, parsed.data);
    cliLogger.info(
      `CLI: Added subcategory "${parsed.data}" under "${selectedCategory}"`
    );
    console.log(
      `Subcategory "${parsed.data}" added under "${selectedCategory}".`
    );

    return parsed.data;
  } catch (err) {
    cliLogger.error("Error creating subcategory:", { error: err });
    throw err;
  }
};

// ADDON
export const promptCreateAddon = async (): Promise<string> => {
  try {
    const { addon } = await inquirer.prompt([
      { type: "input", name: "addon", message: "Enter new addon name:" },
    ]);

    const parsed = nonEmptyStringSchema.safeParse(addon);
    if (!parsed.success) {
      console.log("Invalid addon name.");
      return "";
    }

    await addAddon(parsed.data);
    cliLogger.info(`CLI: Created addon "${parsed.data}"`);
    console.log(`Addon "${parsed.data}" created.`);

    return parsed.data;
  } catch (err) {
    cliLogger.error("Error creating addon:", { error: err });
    throw err;
  }
};

// ITEM CREATION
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
        message: "Pick a category:",
        choices: [...categories.map((c) => c.name), "Add a new category"],
        loop: false,
      },
    ]);

    let selectedCategory = answers.category;

    if (selectedCategory === "Add a new category") {
      selectedCategory = await promptCreateCategory();
    }

    const categoryObj = categories.find((c) => c.name === selectedCategory);

    const subChoices = categoryObj?.subcategories?.map((s) => s.name) || [];
    let subcategory: string | null | undefined = null;

    if (subChoices.length > 0) {
      const { choice } = await inquirer.prompt([
        {
          type: "list",
          name: "choice",
          message: "Pick a subcategory:",
          choices: ["None", ...subChoices, "Add a new subcategory"],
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
          message: "Enter subcategory (optional):",
        },
      ]);

      if (sub.trim()) {
        const parsed = nonEmptyStringSchema.safeParse(sub.trim());
        if (!parsed.success) {
          console.log("Invalid subcategory name.");
        } else {
          await addSubcategory(selectedCategory, parsed.data);
          subcategory = parsed.data;
        }
      }
    }

    const { isVeg } = await inquirer.prompt([
      {
        type: "confirm",
        name: "isVeg",
        message: "Is this vegetarian?",
        default: true,
      },
    ]);

    const ingredientsList = await getIngredients();
    const selectedIngredients: string[] = [];

    while (true) {
      const { ingredient } = await inquirer.prompt([
        {
          type: "list",
          name: "ingredient",
          message: "Pick ingredient:",
          choices: [...ingredientsList, "Add new ingredient", "Done"],
          loop: false,
        },
      ]);

      if (ingredient === "Done") break;

      if (ingredient === "Add new ingredient") {
        const { newIngredient } = await inquirer.prompt([
          {
            type: "input",
            name: "newIngredient",
            message: "Enter ingredient name:",
          },
        ]);

        const parsed = nonEmptyStringSchema.safeParse(newIngredient);
        if (!parsed.success) {
          console.log("Invalid ingredient.");
          continue;
        }

        await addIngredient(parsed.data);
        ingredientsList.push(parsed.data);
        selectedIngredients.push(parsed.data);
      } else {
        selectedIngredients.push(ingredient);
      }
    }

    const addonsList = await getAddons();
    const selectedAddons: string[] = [];

    while (true) {
      const { addon } = await inquirer.prompt([
        {
          type: "list",
          name: "addon",
          message: "Pick addon:",
          choices: [...addonsList, "Add new addon", "Done"],
          loop: false,
        },
      ]);

      if (addon === "Done") break;

      if (addon === "Add new addon") {
        const { newAddon } = await inquirer.prompt([
          { type: "input", name: "newAddon", message: "Enter addon name:" },
        ]);

        const parsed = nonEmptyStringSchema.safeParse(newAddon);
        if (!parsed.success) {
          console.log("Invalid addon.");
          continue;
        }

        await addAddon(parsed.data);
        addonsList.push(parsed.data);
        selectedAddons.push(parsed.data);
      } else {
        selectedAddons.push(addon);
      }
    }

    const rawItem = {
      name: answers.name,
      desc: answers.desc,
      cost: answers.cost,
      category: selectedCategory,
      subcategory,
      isVeg,
      ingredients: selectedIngredients,
      addons: selectedAddons,
    };

    const parsed = cliCreateItemSchema.safeParse(rawItem);

    if (!parsed.success) {
      console.log("Invalid item input:");
      console.log(parsed.error.format());
      cliLogger.warn("CLI validation failed", parsed.error.format());
      return;
    }

    const newItem: NewItem = parsed.data;

    await addItem(newItem);
    cliLogger.info(`CLI: Created item "${newItem.name}"`);
    console.log(`Item "${newItem.name}" added.`);
  } catch (error) {
    cliLogger.error("Error creating item:", { error });
    console.log("Error creating item:", error);
  }
};

// CREATE MENU
export const promptCreateMenu = async (): Promise<void> => {
  try {
    const { action } = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message: "Choose action:",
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
        cliLogger.info("CLI exited");
        console.log("Returning to menu.");
        break;
      default:
        cliLogger.warn("Invalid option");
        console.log("Invalid option.");
        break;
    }
  } catch (error) {
    cliLogger.error("Menu error:", { error });
    console.log("Menu error:", error);
  }
};
