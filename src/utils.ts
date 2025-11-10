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

export const getAllItems = (): Item[] => {
  const data = readData();
  return data.items;
};

export const getItemsByCategory = (category: string): Item[] => {
  const data = readData();
  return data.items.filter(item => item.category === category);
};

export const getItemsBySubcategory = (category: string, subcategory: string): Item[] => {
  const data = readData();
  return data.items.filter(item => item.category === category && item.subcategory === subcategory);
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

export const deleteItemById = (id: string): boolean => {
  const data = readData();
  const itemIndex = data.items.findIndex(item => item.id === id);
  if (itemIndex !== -1) {
    data.items.splice(itemIndex, 1);
    writeData(data);
    return true;
  }
  return false;
};

export const deleteCategory = (category: string): boolean => {
  const data = readData();
  if (data.categories[category]) {
    delete data.categories[category];
    data.items = data.items.filter(item => item.category !== category);
    writeData(data);
    return true;
  }
  return false;
};

export const deleteSubcategory = (category: string, subcategory: string): boolean => {
  const data = readData();
  if (data.categories[category]) {
    const subcategoryIndex = data.categories[category].indexOf(subcategory);
    if (subcategoryIndex !== -1) {
      data.categories[category].splice(subcategoryIndex, 1);
      writeData(data);
      return true;
    }
  }
  return false;
};

export const updateItemById = (
  id: string,
  updatedFields: Partial<Item>
): boolean => {
  const data = readData();
  const itemIndex = data.items.findIndex(item => item.id === id);

  if (itemIndex === -1) return false;

  data.items[itemIndex] = { ...data.items[itemIndex], ...updatedFields };
  writeData(data);
  return true;
};

export const updateCategoryName = (
  oldCategory: string,
  newCategory: string
): boolean => {
  const data = readData();

  if (!data.categories[oldCategory]) return false;
  if (data.categories[newCategory]) return false;

  data.categories[newCategory] = data.categories[oldCategory];
  delete data.categories[oldCategory];

  data.items = data.items.map(item =>
    item.category === oldCategory ? { ...item, category: newCategory } : item
  );

  writeData(data);
  return true;
};

export const updateSubcategoryName = (
  category: string,
  oldSubcategory: string,
  newSubcategory: string
): boolean => {
  const data = readData();

  if (!data.categories[category]) return false;
  const subIndex = data.categories[category].indexOf(oldSubcategory);
  if (subIndex === -1) return false;

  data.categories[category][subIndex] = newSubcategory;

  data.items = data.items.map(item =>
    item.category === category && item.subcategory === oldSubcategory
      ? { ...item, subcategory: newSubcategory }
      : item
  );

  writeData(data);
  return true;
};
