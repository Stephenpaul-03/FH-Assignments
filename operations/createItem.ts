import inquirer from 'inquirer';
import {
  addItem,
  Item,
  getItemById,
  getCategories,
  addCategory,
  addSubcategory,
  getIngredients,
  addIngredient,
  getAddons,
  addAddon,
} from '../src/utils';


export const promptCreateCategory = async (): Promise<string> => {
  const { category } = await inquirer.prompt([
    { type: 'input', name: 'category', message: 'Enter new category name:' }
  ]);
  addCategory(category);
  console.log(`Category "${category}" created.`);
  return category;
};

export const promptCreateSubcategory = async (category?: string): Promise<string | undefined> => {
  let selectedCategory = category;
  const categories = getCategories();

  if (!selectedCategory) {
    const { chosenCategory } = await inquirer.prompt([
      {
        type: 'list',
        name: 'chosenCategory',
        message: 'Select category for subcategory:',
        choices: Object.keys(categories),
        loop: false
      }
    ]);
    selectedCategory = chosenCategory;
  }

  const { subcategory } = await inquirer.prompt([
    { type: 'input', name: 'subcategory', message: 'Enter new subcategory name:' }
  ]);
  addSubcategory(selectedCategory!, subcategory);
  console.log(`Subcategory "${subcategory}" added to "${selectedCategory}".`);
  return subcategory;
};

export const promptCreateAddon = async (): Promise<string> => {
  const { addon } = await inquirer.prompt([
    { type: 'input', name: 'addon', message: 'Enter new addon name:' }
  ]);
  addAddon(addon);
  console.log(`Addon "${addon}" created.`);
  return addon;
};

export const promptCreateItem = async (): Promise<void> => {
  try {
    const categories = getCategories();

    const answers = await inquirer.prompt([
      { type: 'number', name: 'id', message: 'Enter Item ID (numbers only):' },
      { type: 'input', name: 'name', message: 'Enter item name:' },
      { type: 'input', name: 'desc', message: 'Enter description:' },
      { type: 'number', name: 'cost', message: 'Enter cost:' },
      {
        type: 'list',
        name: 'category',
        message: 'Select a category:',
        choices: [...Object.keys(categories), 'Add a new category'],
        loop: false
      }
    ]);

    if (getItemById(String(answers.id))) {
      console.log('Error: ID already exists!');
      return;
    }

    let selectedCategory = answers.category;
    if (selectedCategory === 'Add a new category') {
      selectedCategory = await promptCreateCategory();
    }

    const availableSubcategories = getCategories()[selectedCategory] || [];
    let subcategory: string | undefined;

    if (availableSubcategories.length > 0) {
      const { choice } = await inquirer.prompt([
        {
          type: 'list',
          name: 'choice',
          message: 'Select a subcategory (or none):',
          choices: ['None', ...availableSubcategories, 'Add a new subcategory'],
          loop: false
        }
      ]);

      if (choice === 'Add a new subcategory') {
        subcategory = await promptCreateSubcategory(selectedCategory);
      } else if (choice !== 'None') {
        subcategory = choice;
      }
    } else {
      const { sub } = await inquirer.prompt([
        { type: 'input', name: 'sub', message: 'Enter subcategory (leave empty for none):' }
      ]);
      if (sub.trim()) {
        addSubcategory(selectedCategory, sub.trim());
        subcategory = sub.trim();
      }
    }

    const { isVeg } = await inquirer.prompt([
      { type: 'confirm', name: 'isVeg', message: 'Is this a vegetarian item?', default: true }
    ]);

    const ingredientsList = getIngredients();
    let selectedIngredients: string[] = [];
    let adding = true;

    while (adding) {
      const { ingredient } = await inquirer.prompt([
        {
          type: 'list',
          name: 'ingredient',
          message: 'Select an ingredient (or Add new / Done):',
          choices: [...ingredientsList, 'Add a new ingredient', 'Done'],
          loop: false
        }
      ]);

      if (ingredient === 'Done') break;
      if (ingredient === 'Add a new ingredient') {
        const { newIngredient } = await inquirer.prompt([
          { type: 'input', name: 'newIngredient', message: 'Enter new ingredient name:' }
        ]);
        addIngredient(newIngredient);
        ingredientsList.push(newIngredient);
        selectedIngredients.push(newIngredient);
      } else {
        selectedIngredients.push(ingredient);
      }
    }

    const addonsList = getAddons();
    let selectedAddons: string[] = [];
    adding = true;

    while (adding) {
      const { addon } = await inquirer.prompt([
        {
          type: 'list',
          name: 'addon',
          message: 'Select an addon (or Add new / Done):',
          choices: [...addonsList, 'Add a new addon', 'Done'],
          loop: false
        }
      ]);

      if (addon === 'Done') break;
      if (addon === 'Add a new addon') {
        const { newAddon } = await inquirer.prompt([
          { type: 'input', name: 'newAddon', message: 'Enter new addon name:' }
        ]);
        addAddon(newAddon);
        addonsList.push(newAddon);
        selectedAddons.push(newAddon);
      } else {
        selectedAddons.push(addon);
      }
    }


    const newItem: Omit<Item, 'id'> & { id: string } = {
      id: String(answers.id),
      name: answers.name,
      desc: answers.desc,
      cost: answers.cost,
      category: selectedCategory,
      ...(subcategory ? { subcategory } : {}),
      isVeg,
      ingredients: selectedIngredients,
      addons: selectedAddons,
    } as any;

    addItem(newItem);
    console.log('Item added successfully:', newItem);

  } catch (error) {
    console.error('Error creating item:', error);
  }
};

export const promptCreateMenu = async (): Promise<void> => {
  try{
    const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'What would you like to create?',
      choices: [
        'Item',
        'Category',
        'Subcategory',
        'Addon',
        'Exit'
      ],
      loop: false
    }
  ]);

  switch (action) {
    case 'Item':
      await promptCreateItem();
      break;
    case 'Category':
      await promptCreateCategory();
      break;
    case 'Subcategory':
      await promptCreateSubcategory();
      break;
    case 'Addon':
      await promptCreateAddon();
      break;
    case 'Exit':
      console.log("returning to home");
      break;
    default:
      console.log('invalid option');
      break;
  }
  }
  catch (error){
    console.log("Error in create menu:",error)
  }
};
