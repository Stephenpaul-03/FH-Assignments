import inquirer from 'inquirer';
import { promptCreateItem } from '../operations/createItem';
import { promptDeleteMenu } from "../operations/deleteItem"

const mainMenu = async (): Promise<void> => {
  try {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'What would you like to do?',
        choices: [
          'Create a new item',
          'Delete an item/category/subcategory',
          'Exit'
        ]
      }
    ]);

    switch (action) {
      case 'Create a new item':
        await promptCreateItem(); 
        break;
      case 'Delete an item/category/subcategory':
        await promptDeleteMenu();
        break;
      case 'Exit':
        console.log('');
        process.exit(0); 
        break;
      default:
        console.log('Invalid option');
        break;
    }

    await mainMenu();
  } catch (error) {
    console.error('Error in main menu:', error); 
  }
};

mainMenu();
