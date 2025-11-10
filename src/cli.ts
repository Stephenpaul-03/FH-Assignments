import inquirer from 'inquirer';
import { promptCreateItem } from '../operations/createItem';
import { promptDeleteMenu } from "../operations/deleteItem";
import { promptReadMenu } from "../operations/readItems";
import { promptUpdateMenu } from "../operations/updateItem"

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
          'Read items',
          'Update an item/category/subcategory',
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
      case 'Read items':
        await promptReadMenu();
        break;
        case 'Update an item/category/subcategory':
        await promptUpdateMenu();
        break;
      case 'Exit':
        console.log('cya');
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
