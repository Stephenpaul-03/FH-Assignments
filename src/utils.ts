import fs from 'fs';
import path from 'path';


const dataFilePath = path.join(__dirname, '../src/data.json');


export interface Item {
  id: string;
  name: string;
  desc: string;
  cost: number;
  category: string;
  subcategory: string;
}


const checkFile = (): void => {
  if (!fs.existsSync(dataFilePath)) {
    const initialData = {
      categories: {},
      items: []
    };
    fs.writeFileSync(dataFilePath, JSON.stringify(initialData, null, 2));
    console.log('data.json file created.');
  }
};

const readData = (): { categories: Record<string, string[]>, items: Item[] } => {
  try {
    checkFile();

    const data = fs.readFileSync(dataFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data.json:', error);
    return { categories: {}, items: [] };
  }
};

const writeData = (data: { categories: Record<string, string[]>, items: Item[] }): void => {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error writing to data.json:', error);
  }
};


export const getCategories = (): Record<string, string[]> => {
  const data = readData();
  return data.categories;
};

export const getItemById = (id: string): Item | undefined => {
  const data = readData();
  return data.items.find(item => item.id === id);
};

export const addCategory = (category: string): void => {
  const data = readData();
  if (!data.categories[category]) {
    data.categories[category] = [];
  }
  writeData(data);
};


export const addSubcategory = (category: string, subcategory: string): void => {
  const data = readData();
  if (data.categories[category]) {
    data.categories[category].push(subcategory);
  } else {
    data.categories[category] = [subcategory];
  }
  writeData(data);
};


export const addItem = (item: Item): void => {
  const data = readData();
  data.items.push(item);
  writeData(data);
};



