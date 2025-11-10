import inquirer from "inquirer";
import { promptCreateMenu } from "../operations/createItem";
import { promptDeleteMenu } from "../operations/deleteItem";
import { promptReadMenu } from "../operations/readItems";
import { promptUpdateMenu } from "../operations/updateItem";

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
        await promptCreateMenu();
        break;
      case "Delete":
        await promptDeleteMenu();
        break;
      case "Read":
        await promptReadMenu();
        break;
      case "Update":
        await promptUpdateMenu();
        break;
      case "Exit":
        console.log("cya");
        process.exit(0);
        break;
      default:
        console.log("Invalid option");
        break;
    }

    await mainMenu();
  } catch (error) {
    console.error("Error in main menu:", error);
  }
};

mainMenu();
