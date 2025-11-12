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

// -------------------- VIEW SINGLE ITEM --------------------

export const promptViewItemById = async (): Promise<void> => {
  try {
    const { id } = await inquirer.prompt([
      { type: "input", name: "id", message: "Enter the Item ID to view:" },
    ]);

    const item = await getItemById(id);

    if (item) {
      cliLogger.info(`CLI: Viewed item by ID ${id}`);
      console.log("\nItem found:");
      console.table(item);
    } else {
      cliLogger.warn(`CLI: Item with ID ${id} not found`);
      console.log(`\nItem with ID ${id} not found.`);
    }
  } catch (error) {
    cliLogger.error("Error viewing item by ID:", { error });
    console.error("Error viewing item:", error);
  }
};

// -------------------- VIEW ALL ITEMS --------------------

export const promptViewAllItems = async (): Promise<void> => {
  try {
    const items = await getAllItems();

    if (items.length === 0) {
      cliLogger.info("CLI: No items found when viewing all items");
      console.log("\nNo items available.");
      return;
    }

    cliLogger.info(`CLI: Viewed all items (${items.length} total)`);
    console.log("\nAll Items:");
    items.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name} (ID: ${item.id})`);
    });
  } catch (error) {
    cliLogger.error("Error viewing all items:", { error });
    console.error("Error viewing all items:", error);
  }
};

// -------------------- VIEW BY CATEGORY / SUBCATEGORY --------------------

export const promptViewItemsByCategory = async (): Promise<void> => {
  try {
    const allItems = await getAllItems();
    const categories = Array.from(
      new Set(allItems.map((item) => item.category))
    );

    if (categories.length === 0) {
      cliLogger.warn("CLI: No categories found when filtering by category");
      console.log("\nNo categories found.");
      return;
    }

    const { category } = await inquirer.prompt([
      {
        type: "list",
        name: "category",
        message: "Select the category to view items:",
        choices: ["All", ...categories],
        loop: false,
      },
    ]);

    if (category === "All") {
      cliLogger.info("CLI: Viewing all items via category filter");
      await promptViewAllItems();
      return;
    }

    const { viewBySubcategory } = await inquirer.prompt([
      {
        type: "list",
        name: "viewBySubcategory",
        message: "Do you want to list items by subcategory?",
        choices: ["Yes", "No"],
      },
    ]);

    const items = await getItemsByCategory(category);

    if (items.length === 0) {
      cliLogger.warn(`CLI: No items found in category "${category}"`);
      console.log(`\nNo items found in category "${category}".`);
      return;
    }

    if (viewBySubcategory === "Yes") {
      const subcategories = Array.from(
        new Set(items.map((item) => item.subcategory).filter(Boolean))
      );

      if (subcategories.length === 0) {
        cliLogger.warn(
          `CLI: No subcategories found under category "${category}"`
        );
        console.log(`\nNo subcategories found under category "${category}".`);
        return;
      }

      const { subcategory } = await inquirer.prompt([
        {
          type: "list",
          name: "subcategory",
          message: "Select the subcategory to view items:",
          choices: ["All", ...subcategories],
          loop: false,
        },
      ]);

      if (subcategory === "All") {
        cliLogger.info(`CLI: Viewed all items under category "${category}"`);
        console.log(`\nAll items in category "${category}":`);
        items.forEach((item, index) =>
          console.log(`${index + 1}. ${item.name} (ID: ${item.id})`)
        );
      } else {
        const filteredItems = await getItemsBySubcategory(
          category,
          subcategory
        );
        if (filteredItems.length === 0) {
          cliLogger.warn(
            `CLI: No items found in subcategory "${subcategory}" under "${category}"`
          );
          console.log(`\nNo items found in subcategory "${subcategory}".`);
          return;
        }

        cliLogger.info(
          `CLI: Viewed ${filteredItems.length} items in subcategory "${subcategory}" under "${category}"`
        );
        console.log(`\nItems in subcategory "${subcategory}":`);
        filteredItems.forEach((item, index) =>
          console.log(`${index + 1}. ${item.name} (ID: ${item.id})`)
        );
      }
    } else {
      cliLogger.info(`CLI: Viewed items in category "${category}"`);
      console.log(`\nItems in category "${category}":`);
      items.forEach((item, index) =>
        console.log(`${index + 1}. ${item.name} (ID: ${item.id})`)
      );
    }
  } catch (error) {
    cliLogger.error("Error viewing items by category:", { error });
    console.error("Error viewing items by category:", error);
  }
};

// -------------------- VIEW BY INGREDIENTS --------------------

export const promptViewItemsByIngredients = async (): Promise<void> => {
  try {
    const ingredients = (await getIngredients()).sort((a, b) =>
      a.localeCompare(b)
    );

    if (ingredients.length === 0) {
      cliLogger.warn("CLI: No ingredients found to filter items by");
      console.log("\nNo ingredients found.");
      return;
    }

    const { selectedIngredients } = await inquirer.prompt([
      {
        type: "checkbox",
        name: "selectedIngredients",
        message: "Select ingredients to filter by:",
        choices: ingredients,
        pageSize: 10,
        loop: false,
      },
    ]);

    if (selectedIngredients.length === 0) {
      cliLogger.info("CLI: No ingredients selected for filter");
      console.log("\nNo ingredients selected.");
      return;
    }

    const allItems = await getAllItems();
    const filtered = allItems.filter((item) =>
      selectedIngredients.every((ing) => item.ingredients.includes(ing))
    );

    if (filtered.length === 0) {
      cliLogger.info(
        `CLI: No items matched ingredients filter: ${selectedIngredients.join(", ")}`
      );
      console.log("\nNo items found with those ingredients.");
      return;
    }

    cliLogger.info(
      `CLI: Filtered ${filtered.length} items by ingredients: ${selectedIngredients.join(", ")}`
    );
    console.log("\nFiltered Items:");
    filtered.forEach((item, index) =>
      console.log(`${index + 1}. ${item.name} (ID: ${item.id})`)
    );
  } catch (error) {
    cliLogger.error("Error filtering items by ingredients:", { error });
    console.error("Error filtering items by ingredients:", error);
  }
};

// -------------------- VIEW BY ADDONS --------------------

export const promptViewItemsByAddons = async (): Promise<void> => {
  try {
    const addons = (await getAddons()).sort((a, b) => a.localeCompare(b));

    if (addons.length === 0) {
      cliLogger.warn("CLI: No addons found to filter items by");
      console.log("\nNo addons found.");
      return;
    }

    const { selectedAddons } = await inquirer.prompt([
      {
        type: "checkbox",
        name: "selectedAddons",
        message: "Select addons to filter by:",
        choices: addons,
        pageSize: 10,
        loop: false,
      },
    ]);

    if (selectedAddons.length === 0) {
      cliLogger.info("CLI: No addons selected for filter");
      console.log("\nNo addons selected.");
      return;
    }

    const allItems = await getAllItems();
    const filtered = allItems.filter((item) =>
      selectedAddons.every((addon) => item.addons.includes(addon))
    );

    if (filtered.length === 0) {
      cliLogger.info(
        `CLI: No items matched addons filter: ${selectedAddons.join(", ")}`
      );
      console.log("\nNo items found with those addons.");
      return;
    }

    cliLogger.info(
      `CLI: Filtered ${filtered.length} items by addons: ${selectedAddons.join(", ")}`
    );
    console.log("\nFiltered Items:");
    filtered.forEach((item, index) =>
      console.log(`${index + 1}. ${item.name} (ID: ${item.id})`)
    );
  } catch (error) {
    cliLogger.error("Error filtering items by addons:", { error });
    console.error("Error filtering items by addons:", error);
  }
};

// -------------------- MAIN READ MENU --------------------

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
        console.log("\nReturning to home...");
        break;
      default:
        cliLogger.warn("CLI: Invalid option selected in read menu");
        console.log("\nInvalid action.");
        break;
    }
  } catch (error) {
    cliLogger.error("Error in read menu:", { error });
    console.error("Error in read menu:", error);
  }
};
