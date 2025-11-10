import inquirer from 'inquirer';
import {
  getAllItems,
  getItemsByCategory,
  getItemsBySubcategory,
  getItemById,
  getIngredients,
  getAddons
} from '../src/utils';


export const promptViewItemById = async (): Promise<void> => {
  try {
    const { id } = await inquirer.prompt([
      { type: 'input', name: 'id', message: 'Enter the Item ID to view:' }
    ]);

    const item = getItemById(id);

    if (item) {
      console.log('Item found:', item);
    } else {
      console.log(`Item with ID ${id} not found.`);
    }
  } catch (error) {
    console.error('Error viewing item:', error);
  }
};

export const promptViewAllItems = async (): Promise<void> => {
  try {
    const items = getAllItems();

    if (items.length === 0) {
      console.log('No items available.');
      return;
    }

    console.log('All Items:');
    items.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name} (ID: ${item.id})`);
    });
  } catch (error) {
    console.error('Error viewing all items:', error);
  }
};

export const promptViewItemsByCategory = async (): Promise<void> => {
  try {
    const categories = Array.from(new Set(getAllItems().map(item => item.category)));
    const { category } = await inquirer.prompt([
      {
        type: 'list',
        name: 'category',
        message: 'Select the category to view items:',
        choices: ['All', ...categories],
        loop: false
      }
    ]);

    if (category === 'All') {
      await promptViewAllItems();
      return;
    }

    const { viewBySubcategory } = await inquirer.prompt([
      {
        type: 'list',
        name: 'viewBySubcategory',
        message: 'Do you want to list items by subcategory?',
        choices: ['Yes', 'No']
      }
    ]);

    const items = getItemsByCategory(category);

    if (viewBySubcategory === 'Yes') {
      const subcategories = Array.from(new Set(items.map(item => item.subcategory)));
      const { subcategory } = await inquirer.prompt([
        {
          type: 'list',
          name: 'subcategory',
          message: 'Select the subcategory to view items:',
          choices: ['All', ...subcategories],
          loop: false
        }
      ]);

      if (subcategory === 'All') {
        console.log('All items in the category:');
        items.forEach((item, index) => {
          console.log(`${index + 1}. ${item.name} (ID: ${item.id})`);
        });
      } else {
        const filteredItems = getItemsBySubcategory(category, subcategory);
        console.log(`Items in ${subcategory} subcategory:`);
        filteredItems.forEach((item, index) => {
          console.log(`${index + 1}. ${item.name} (ID: ${item.id})`);
        });
      }
    } else {
      console.log('All items in the category:');
      items.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} (ID: ${item.id})`);
      });
    }
  } catch (error) {
    console.error('Error viewing items by category:', error);
  }
};

export const promptViewItemsByIngredients = async (): Promise<void> => {
  try {
    const ingredients = getIngredients().sort((a, b) => a.localeCompare(b));

    const { selectedIngredients } = await inquirer.prompt([
      {
        type: 'checkbox',
        name: 'selectedIngredients',
        message: 'Select ingredients to filter by:',
        choices: ingredients,
        pageSize: 10,
        loop: false
      }
    ]);

    if (selectedIngredients.length === 0) {
      console.log('No ingredients selected.');
      return;
    }

    const items = getAllItems().filter(item =>
      selectedIngredients.every((ing: string) => item.ingredients.includes(ing))
    );

    if (items.length === 0) {
      console.log('No items found with selected ingredients.');
      return;
    }

    console.log('Filtered Items:');
    items.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name} (ID: ${item.id})`);
    });
  } catch (error) {
    console.error('Error filtering items by ingredients:', error);
  }
};

export const promptViewItemsByAddons = async (): Promise<void> => {
  try {
    const addons = getAddons().sort((a, b) => a.localeCompare(b));

    const { selectedAddons } = await inquirer.prompt([
      {
        type: 'checkbox',
        name: 'selectedAddons',
        message: 'Select addons to filter by:',
        choices: addons,
        pageSize: 10,
        loop: false
      }
    ]);

    if (selectedAddons.length === 0) {
      console.log('No addons selected.');
      return;
    }

    const items = getAllItems().filter(item =>
      selectedAddons.every((addon: string) => item.addons.includes(addon))
    );

    if (items.length === 0) {
      console.log('No items found with selected addons.');
      return;
    }

    console.log('Filtered Items:');
    items.forEach((item, index) => {
      console.log(`${index + 1}. ${item.name} (ID: ${item.id})`);
    });
  } catch (error) {
    console.error('Error filtering items by addons:', error);
  }
};

export const promptReadMenu = async (): Promise<void> => {
  try {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'What would you like to do?',
        choices: [
          'View an item by ID',
          'View all items',
          'View items by category',
          'View items by ingredients',
          'View items by addons',
          'Exit'
        ]
      }
    ]);

    switch (action) {
      case 'View an item by ID':
        await promptViewItemById();
        break;
      case 'View all items':
        await promptViewAllItems();
        break;
      case 'View items by category':
        await promptViewItemsByCategory();
        break;
      case 'View items by ingredients':
        await promptViewItemsByIngredients();
        break;
      case 'View items by addons':
        await promptViewItemsByAddons();
        break;
      case 'Exit':
        console.log('returning to home');
        break;
      default:
        console.log('Invalid action');
        break;
    }
  } catch (error) {
    console.error('Error in read menu:', error);
  }
};
