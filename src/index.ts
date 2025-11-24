import inquirer from "inquirer";
import { promptCreateMenu } from "./cli/createItem";
import { promptDeleteMenu } from "./cli/deleteItem";
import { promptReadMenu } from "./cli/readItems";
import { promptUpdateMenu } from "./cli/updateItem";

const mainMenu = async (): Promise<void> => {
  try {
    const { action } = await inquirer.prompt([
      {
        type: "list",
        name: "action",
        message: "What would you like to do?",
        choices: ["Create", "Delete", "Read", "Update", "Exit"],
      },
    ]);

    switch (action) {
      case "Create":
        try {
          await promptCreateMenu();
        } catch (err) {
          console.error("Error during creation flow:", err);
        }
        break;

      case "Delete":
        try {
          await promptDeleteMenu();
        } catch (err) {
          console.error("Error during deletion flow:", err);
        }
        break;

      case "Read":
        try {
          await promptReadMenu();
        } catch (err) {
          console.error("Error during read flow:", err);
        }
        break;

      case "Update":
        try {
          await promptUpdateMenu();
        } catch (err) {
          console.error("Error during update flow:", err);
        }
        break;

      case "Exit":
        console.log("Exiting... Goodbye!");
        process.exit(0);

      default:
        console.warn("Invalid option selected. Try again.");
        break;
    }

    await new Promise((resolve) => setTimeout(resolve, 150));
    await mainMenu();
  } catch (err) {
    console.error("Unexpected error in main menu:", err);

    const retry = await inquirer.prompt([
      {
        type: "confirm",
        name: "retry",
        message: "Something went wrong. Return to main menu?",
        default: true,
      },
    ]);

    if (retry.retry) {
      await mainMenu();
    } else {
      console.log("Exiting... Goodbye!");
      process.exit(1);
    }
  }
};

(async () => {
  try {
    await mainMenu();
  } catch (err) {
    console.error("Fatal CLI error:", err);
    process.exit(1);
  }
})();
