import inquirer from 'inquirer';
import {
  getCategories,
  getItems,
  deleteItemById,
  deleteCategory,
  deleteSubcategory,
  getAddons,
  deleteAddon,
  updateItemCategory,
  updateItemSubcategory
} from '../src/utils';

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
        choices: Object.keys(categories),
        loop: false
      }
    ]);

    const itemsInCategory = getItems().filter(item => item.category === category);

    if (itemsInCategory.length > 0) {
      const { action } = await inquirer.prompt([
        {
          type: 'list',
          name: 'action',
          message: `Category "${category}" has ${itemsInCategory.length} items. What would you like to do with them?`,
          choices: [
            'Delete all items in this category',
            'Move items to another category'
          ],
          loop: false
        }
      ]);

      if (action === 'Move items to another category') {
        const otherCategories = Object.keys(categories).filter(cat => cat !== category);
        const { targetCategory } = await inquirer.prompt([
          {
            type: 'list',
            name: 'targetCategory',
            message: 'Select the category to move items to:',
            choices: otherCategories,
            loop: false
          }
        ]);

        itemsInCategory.forEach(item => updateItemCategory(item.id, targetCategory));
        console.log(`Moved ${itemsInCategory.length} items to category "${targetCategory}".`);
      } else {
        itemsInCategory.forEach(item => deleteItemById(item.id));
        console.log(`Deleted ${itemsInCategory.length} items in category "${category}".`);
      }
    }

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
        message: 'Select the category:',
        choices: Object.keys(categories),
        loop: false
      }
    ]);

    const { subcategory } = await inquirer.prompt([
      {
        type: 'list',
        name: 'subcategory',
        message: 'Select the subcategory to delete:',
        choices: categories[category],
        loop: false
      }
    ]);

    const itemsInSubcategory = getItems().filter(
      item => item.category === category && item.subcategory === subcategory
    );

    if (itemsInSubcategory.length > 0) {
      const { action } = await inquirer.prompt([
        {
          type: 'list',
          name: 'action',
          message: `Subcategory "${subcategory}" has ${itemsInSubcategory.length} items. What would you like to do with them?`,
          choices: [
            'Delete all items in this subcategory',
            'Move items to another subcategory'
          ],
          loop: false
        }
      ]);

      if (action === 'Move items to another subcategory') {
        const otherSubcategories = categories[category].filter(sub => sub !== subcategory);
        const { targetSubcategory } = await inquirer.prompt([
          {
            type: 'list',
            name: 'targetSubcategory',
            message: 'Select the subcategory to move items to:',
            choices: otherSubcategories,
            loop: false
          }
        ]);

        itemsInSubcategory.forEach(item =>
          updateItemSubcategory(item.id, targetSubcategory)
        );
        console.log(`Moved ${itemsInSubcategory.length} items to subcategory "${targetSubcategory}".`);
      } else {
        itemsInSubcategory.forEach(item => deleteItemById(item.id));
        console.log(`Deleted ${itemsInSubcategory.length} items in subcategory "${subcategory}".`);
      }
    }

    const isDeleted = deleteSubcategory(category, subcategory);
    if (isDeleted) {
      console.log(`Subcategory "${subcategory}" has been deleted.`);
    } else {
      console.log(`Subcategory "${subcategory}" not found.`);
    }
  } catch (error) {
    console.error('Error deleting subcategory:', error);
  }
};

export const promptDeleteAddon = async (): Promise<void> => {
  try {
    const addons = getAddons();
    const { addon } = await inquirer.prompt([
      {
        type: 'list',
        name: 'addon',
        message: 'Select an addon to delete:',
        choices: addons,
        loop: false
      }
    ]);

    const isDeleted = deleteAddon(addon);

    if (isDeleted) {
      console.log(`Addon "${addon}" has been deleted.`);
    } else {
      console.log(`Addon "${addon}" not found.`);
    }
  } catch (error) {
    console.error('Error deleting addon:', error);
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
          'Delete an addon',
          'Exit'
        ],
        loop: false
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
      case 'Delete an addon':
        await promptDeleteAddon();
        break;
      case 'Exit':
        console.log('returning to home');
        break;
      default:
        console.log('Invalid option');
        break;
    }
  } catch (error) {
    console.error('Error in delete menu:', error);
  }
};
