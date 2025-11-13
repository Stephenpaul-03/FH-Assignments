import inquirer from "inquirer";
import {
  getAllItems,
  getItemsByCategory,
  getItemsBySubcategory,
  getItemById,
} from "../db/item.services";
import { getIngredients } from "../db/ingredients.services";
import { getAddons } from "../db/addon.services";
import { cliLogger } from "../utils/logger";
import { cliIdSchema, cliNonEmptyString } from "../zod/cli/cli.common.schema";

// VIEW ITEM BY ID
export const promptViewItemById = async (): Promise<void> => {
  try {
    const { id } = await inquirer.prompt([
      { type: "input", name: "id", message: "Enter the item ID:" },
    ]);

    const parsed = cliIdSchema.safeParse(id);
    if (!parsed.success) {
      console.log("\nInvalid ID.");
      return;
    }

    const item = await getItemById(parsed.data);

    if (item) {
      cliLogger.info(`CLI: Viewed item ${parsed.data}`);
      console.log("\nItem found:");
      console.table(item);
    } else {
      cliLogger.warn(`CLI: Item ${parsed.data} not found`);
      console.log("\nItem not found.");
    }
  } catch (error) {
    cliLogger.error("Error viewing item by ID:", { error });
    console.error("Error:", error);
  }
};

// VIEW ALL ITEMS
export const promptViewAllItems = async (): Promise<void> => {
  try {
    const items = await getAllItems();

    if (items.length === 0) {
      cliLogger.info("CLI: No items in DB");
      console.log("\nNo items available.");
      return;
    }

    cliLogger.info(`CLI: Viewed all items (${items.length})`);
    console.log("\nAll Items:");
    items.forEach((item, i) => {
      console.log(`${i + 1}. ${item.name} (ID: ${item.id})`);
    });
  } catch (error) {
    cliLogger.error("Error viewing items:", { error });
    console.error("Error:", error);
  }
};

// VIEW ITEMS BY CATEGORY + OPTIONAL SUBCATEGORY
export const promptViewItemsByCategory = async (): Promise<void> => {
  try {
    const items = await getAllItems();
    const categories = Array.from(new Set(items.map((i) => i.category)));

    if (categories.length === 0) {
      cliLogger.warn("CLI: No categories found");
      console.log("\nNo categories found.");
      return;
    }

    const { category } = await inquirer.prompt([
      {
        type: "list",
        name: "category",
        message: "Select a category:",
        choices: ["All", ...categories],
        loop: false,
      },
    ]);

    const parsed = cliNonEmptyString.safeParse(category);
    if (!parsed.success) {
      console.log("\nInvalid category.");
      return;
    }

    if (parsed.data === "All") {
      cliLogger.info("CLI: Viewing all items via category filter");
      await promptViewAllItems();
      return;
    }

    const categoryName = parsed.data;

    const { viewBySubcategory } = await inquirer.prompt([
      {
        type: "list",
        name: "viewBySubcategory",
        message: "Show items by subcategory?",
        choices: ["Yes", "No"],
        loop: false,
      },
    ]);

    const itemsInCategory = await getItemsByCategory(categoryName);

    if (itemsInCategory.length === 0) {
      cliLogger.warn(`CLI: No items in category "${categoryName}"`);
      console.log(`\nNo items found in "${categoryName}".`);
      return;
    }

    if (viewBySubcategory === "No") {
      cliLogger.info(`CLI: Viewed items in category "${categoryName}"`);
      console.log(`\nItems in ${categoryName}:`);
      itemsInCategory.forEach((item, i) => {
        console.log(`${i + 1}. ${item.name} (ID: ${item.id})`);
      });
      return;
    }

    const subcategories = Array.from(
      new Set(
        itemsInCategory
          .map((i) => i.subcategory)
          .filter((s): s is string => Boolean(s))
      )
    );

    if (subcategories.length === 0) {
      cliLogger.warn(`CLI: No subcategories in "${categoryName}"`);
      console.log(`\nNo subcategories in "${categoryName}".`);
      return;
    }

    const { subcategory } = await inquirer.prompt([
      {
        type: "list",
        name: "subcategory",
        message: "Select a subcategory:",
        choices: ["All", ...subcategories],
        loop: false,
      },
    ]);

    const parsedSub = cliNonEmptyString.safeParse(subcategory);
    if (!parsedSub.success) {
      console.log("\nInvalid subcategory.");
      return;
    }

    if (parsedSub.data === "All") {
      cliLogger.info(`CLI: Viewed all items under category "${categoryName}"`);
      console.log(`\nAll items in "${categoryName}":`);
      itemsInCategory.forEach((item, i) => {
        console.log(`${i + 1}. ${item.name} (ID: ${item.id})`);
      });
      return;
    }

    const filtered = await getItemsBySubcategory(categoryName, parsedSub.data);

    if (filtered.length === 0) {
      cliLogger.warn(
        `CLI: No items in subcategory "${parsedSub.data}" under "${categoryName}"`
      );
      console.log("\nNo items found.");
      return;
    }

    cliLogger.info(
      `CLI: Viewed ${filtered.length} items in subcategory "${parsedSub.data}" under "${categoryName}"`
    );

    console.log(`\nItems in ${parsedSub.data}:`);
    filtered.forEach((item, i) =>
      console.log(`${i + 1}. ${item.name} (ID: ${item.id})`)
    );
  } catch (error) {
    cliLogger.error("Error viewing items by category:", { error });
    console.error("Error:", error);
  }
};

// VIEW BY INGREDIENTS
export const promptViewItemsByIngredients = async (): Promise<void> => {
  try {
    const ingredients = (await getIngredients()).sort();

    if (ingredients.length === 0) {
      cliLogger.warn("CLI: No ingredients found");
      console.log("\nNo ingredients.");
      return;
    }

    const { selectedIngredients } = await inquirer.prompt([
      {
        type: "checkbox",
        name: "selectedIngredients",
        message: "Select ingredients:",
        choices: ingredients,
        loop: false,
        pageSize: 10,
      },
    ]);

    if (
      !Array.isArray(selectedIngredients) ||
      selectedIngredients.length === 0
    ) {
      cliLogger.info("CLI: No ingredients selected");
      console.log("\nNo ingredients selected.");
      return;
    }

    const items = await getAllItems();

    const filtered = items.filter((item) =>
      selectedIngredients.every((ing) => item.ingredients.includes(ing))
    );

    if (filtered.length === 0) {
      cliLogger.info(
        `CLI: No items matched ingredients filter: ${selectedIngredients.join(
          ", "
        )}`
      );
      console.log("\nNo items found.");
      return;
    }

    cliLogger.info(
      `CLI: Filtered ${
        filtered.length
      } items using ingredients: ${selectedIngredients.join(", ")}`
    );

    console.log("\nFiltered Items:");
    filtered.forEach((item, i) =>
      console.log(`${i + 1}. ${item.name} (ID: ${item.id})`)
    );
  } catch (error) {
    cliLogger.error("Error filtering items by ingredients:", { error });
    console.error("Error:", error);
  }
};

// VIEW BY ADDONS
export const promptViewItemsByAddons = async (): Promise<void> => {
  try {
    const addons = (await getAddons()).sort();

    if (addons.length === 0) {
      cliLogger.warn("CLI: No addons found");
      console.log("\nNo addons.");
      return;
    }

    const { selectedAddons } = await inquirer.prompt([
      {
        type: "checkbox",
        name: "selectedAddons",
        message: "Select addons:",
        choices: addons,
        loop: false,
        pageSize: 10,
      },
    ]);

    if (!Array.isArray(selectedAddons) || selectedAddons.length === 0) {
      cliLogger.info("CLI: No addons selected");
      console.log("\nNo addons selected.");
      return;
    }

    const items = await getAllItems();

    const filtered = items.filter((item) =>
      selectedAddons.every((addon) => item.addons.includes(addon))
    );

    if (filtered.length === 0) {
      cliLogger.info(
        `CLI: No items matched addon filter: ${selectedAddons.join(", ")}`
      );
      console.log("\nNo items found.");
      return;
    }

    cliLogger.info(
      `CLI: Filtered ${
        filtered.length
      } items using addons: ${selectedAddons.join(", ")}`
    );

    console.log("\nFiltered Items:");
    filtered.forEach((item, i) =>
      console.log(`${i + 1}. ${item.name} (ID: ${item.id})`)
    );
  } catch (error) {
    cliLogger.error("Error filtering items by addons:", { error });
    console.error("Error:", error);
  }
};

// MAIN READ MENU
export const promptReadMenu = async (): Promise<void> => {
  try {
    const { action } = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message: "What would you like to do?",
        choices: [
          "View an item by ID",
          "View all items",
          "View items by category",
          "View items by ingredients",
          "View items by addons",
          "Exit",
        ],
      },
    ]);

    switch (action) {
      case "View an item by ID":
        await promptViewItemById();
        break;

      case "View all items":
        await promptViewAllItems();
        break;

      case "View items by category":
        await promptViewItemsByCategory();
        break;

      case "View items by ingredients":
        await promptViewItemsByIngredients();
        break;

      case "View items by addons":
        await promptViewItemsByAddons();
        break;

      case "Exit":
        cliLogger.info("CLI: Exited read menu");
        console.log("\nReturning...");
        break;

      default:
        cliLogger.warn("CLI: Invalid read menu option");
        console.log("\nInvalid option.");
        break;
    }
  } catch (error) {
    cliLogger.error("Error in read menu:", { error });
    console.error("Error:", error);
  }
};
