import inquirer from 'inquirer';
import { addItem, Item, getItemById, getCategories, addCategory, addSubcategory } from '../src/utils';

export const promptCreateItem = async (): Promise<void> => {
  try {
    const categories = getCategories();
    const answers = await inquirer.prompt([
      { type: 'number', name: 'id', message: 'Enter Item ID (numbers only):' },
      { type: 'input', name: 'name', message: 'Enter name:' },
      { type: 'input', name: 'desc', message: 'Enter description:' },
      { type: 'number', name: 'cost', message: 'Enter cost:' },
      {
        type: 'list',
        name: 'category',
        message: 'Select a category:',
        choices: [
          ...Object.keys(categories), 
          'Add a new category' 
        ]
      }
    ]);

    if (getItemById(String(answers.id))) {
      console.log('Error: ID already exists!');
      return;
    }

    let selectedCategory = answers.category;
    let subcategory: string;

    if (selectedCategory === 'Add a new category') {
      const newCategoryAnswer = await inquirer.prompt([
        { type: 'input', name: 'newCategory', message: 'Enter new category name:' }
      ]);
      selectedCategory = newCategoryAnswer.newCategory;

      addCategory(selectedCategory);
      console.log(`New category "${selectedCategory}" added.`);
    }


    const availableSubcategories = categories[selectedCategory] || [];

    if (availableSubcategories.length > 0) {
      const subcategoryAnswer = await inquirer.prompt([
        {
          type: 'list',
          name: 'subcategory',
          message: 'Select a subcategory:',
          choices: availableSubcategories.concat(['Add a new subcategory']) 
        }
      ]);
      subcategory = subcategoryAnswer.subcategory;


      if (subcategory === 'Add a new subcategory') {
        const newSubcategoryAnswer = await inquirer.prompt([
          { type: 'input', name: 'newSubcategory', message: 'Enter new subcategory name:' }
        ]);
        subcategory = newSubcategoryAnswer.newSubcategory;
        addSubcategory(selectedCategory, subcategory);
        console.log(`New subcategory "${subcategory}" added to category "${selectedCategory}".`);
      }
    } else {
      const subcategoryAnswer = await inquirer.prompt([
        { type: 'input', name: 'subcategory', message: 'Enter a new subcategory:' }
      ]);
      subcategory = subcategoryAnswer.subcategory;

      addSubcategory(selectedCategory, subcategory);
      console.log(`New subcategory "${subcategory}" added to category "${selectedCategory}".`);
    }

    const newItem: Omit<Item, 'id'> & { id: string } = {
      id: String(answers.id),
      name: answers.name,
      desc: answers.desc,
      cost: answers.cost,
      category: selectedCategory,
      subcategory
    };

    addItem(newItem);
    console.log('Item added successfully:', newItem);

  } catch (error) {
    console.error('Error creating item:', error);
  }
};
