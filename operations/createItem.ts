import inquirer from 'inquirer';
import { addItem, Item, getItemById } from '../src/utils';

export const promptCreateItem = async (): Promise<void> => {
  try {
    const answers = await inquirer.prompt([
      { type: 'number', name: 'id', message: 'Enter Item ID(numbers only):' },
      { type: 'input', name: 'name', message: 'Enter name:' },
      { type: 'input', name: 'desc', message: 'Enter description:' },
      { type: 'number', name: 'cost', message: 'Enter cost:' },
      { type: 'input', name: 'category', message: 'Enter category:' },
      { type: 'input', name: 'subcategory', message: 'Enter subcategory:' },
    ]);

    if (getItemById(String(answers.id))) {
      console.log('Error: ID already exists!');
      return;
    }

    const newItem: Omit<Item, 'id'> & { id: string } = {
      id: String(answers.id),
      name: answers.name,
      desc: answers.desc,
      cost: answers.cost,
      category: answers.category,
      subcategory: answers.subcategory
    };

    addItem(newItem);
    console.log('Item added successfully:', newItem);
  } catch (error) {
    console.error('Error creating item:', error);
  }
};
