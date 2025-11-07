import inquirer from 'inquirer';
import { promptCreateItem } from '../operations/createItem';

const mainMenu = async (): Promise<void> => {
  try {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'What would you like to do?',
        choices: [
          'Create a new item',
          'Exit'
        ]
      }
    ]);

    switch (action) {
      case 'Create a new item':
        await promptCreateItem(); 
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
