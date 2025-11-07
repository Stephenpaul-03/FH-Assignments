import inquirer from 'inquirer';
import { getCategories, deleteItemById, deleteCategory, deleteSubcategory } from '../src/utils';

export const promptDeleteItem = async (): Promise<void> => {
  try {
    const { id } = await inquirer.prompt([
      { type: 'input', name: 'id', message: 'Enter the Item ID to delete:' }
    ]);

    const isDeleted = deleteItemById(id);

    if (isDeleted) {
      console.log(`Item with ID ${id} has been deleted.`);
    } else {
      console.log(`Item with ID ${id} not found.`);
    }
  } catch (error) {
    console.error('Error deleting item:', error);
  }
};

export const promptDeleteCategory = async (): Promise<void> => {
  try {
    const categories = getCategories();
    const { category } = await inquirer.prompt([
      {
        type: 'list',
        name: 'category',
        message: 'Select the category to delete:',
        choices: Object.keys(categories)
      }
    ]);

    const isDeleted = deleteCategory(category);

    if (isDeleted) {
      console.log(`Category "${category}" has been deleted.`);
    } else {
      console.log(`Category "${category}" not found.`);
    }
  } catch (error) {
    console.error('Error deleting category:', error);
  }
};


export const promptDeleteSubcategory = async (): Promise<void> => {
  try {
    const categories = getCategories();
    const { category } = await inquirer.prompt([
      {
        type: 'list',
        name: 'category',
        message: 'Select the category to delete a subcategory from:',
        choices: Object.keys(categories)
      }
    ]);

    const { subcategory } = await inquirer.prompt([
      {
        type: 'list',
        name: 'subcategory',
        message: 'Select the subcategory to delete:',
        choices: categories[category]
      }
    ]);

    const isDeleted = deleteSubcategory(category, subcategory);

    if (isDeleted) {
      console.log(`Subcategory "${subcategory}" has been deleted from category "${category}".`);
    } else {
      console.log(`Subcategory "${subcategory}" not found in category "${category}".`);
    }
  } catch (error) {
    console.error('Error deleting subcategory:', error);
  }
};

export const promptDeleteMenu = async (): Promise<void> => {
  try {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'What would you like to delete?',
        choices: [
          'Delete an item',
          'Delete a category',
          'Delete a subcategory',
          'Exit'
        ]
      }
    ]);

    switch (action) {
      case 'Delete an item':
        await promptDeleteItem();
        break;
      case 'Delete a category':
        await promptDeleteCategory();
        break;
      case 'Delete a subcategory':
        await promptDeleteSubcategory();
        break;
      case 'Exit':
        console.log('');
        break;
      default:
        console.log('Invalid option');
        break;
    }
  } catch (error) {
    console.error('Error in delete menu:', error);
  }
};
