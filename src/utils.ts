import fs from "fs";
import path from "path";

const dataFilePath = path.join(__dirname, "../src/data.json");

export type Item = {
  id: string;
  name: string;
  desc: string;
  cost: number;
  category: string;
  subcategory?: string;
  isVeg: boolean;
  ingredients: string[];
  addons: string[];
};

type DataStructure = {
  categories: Record<string, string[]>;
  items: Item[];
  ingredients: string[];
  addons: string[];
};

const checkFile = (): void => {
  if (!fs.existsSync(dataFilePath)) {
    const initialData: DataStructure = {
      categories: {},
      items: [],
      ingredients: [],
      addons: [],
    };
    fs.writeFileSync(dataFilePath, JSON.stringify(initialData, null, 2));
  }
};

const readData = (): DataStructure => {
  try {
    checkFile();
    const data = fs.readFileSync(dataFilePath, "utf-8");
    const parsed = JSON.parse(data);
    if (!parsed.ingredients) parsed.ingredients = [];
    if (!parsed.addons) parsed.addons = [];
    return parsed;
  } catch {
    return { categories: {}, items: [], ingredients: [], addons: [] };
  }
};

const writeData = (data: DataStructure): void => {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
  } catch {}
};

// -------------------- GET FUNCTIONS --------------------

export const getCategories = (): Record<string, string[]> =>
  readData().categories;

export const getAllItems = (): Item[] => readData().items;

export const getItems = (): Item[] => getAllItems();

export const getItemById = (id: string): Item | undefined =>
  readData().items.find((item) => item.id === id);

export const getItemsByCategory = (category: string): Item[] =>
  readData().items.filter((item) => item.category === category);

export const getItemsBySubcategory = (category: string,subcategory: string): Item[] =>
  readData().items.filter(
    (item) => item.category === category && item.subcategory === subcategory
  );

export const getIngredients = (): string[] => readData().ingredients;

export const getAddons = (): string[] => readData().addons;

// -------------------- ADD FUNCTIONS --------------------

export const addCategory = (category: string): void => {
  const data = readData();
  if (!data.categories[category]) {
    data.categories[category] = [];
    writeData(data);
  }
};

export const addSubcategory = (category: string, subcategory: string): void => {
  const data = readData();
  if (!data.categories[category]) data.categories[category] = [];
  if (!data.categories[category].includes(subcategory)) {
    data.categories[category].push(subcategory);
    writeData(data);
  }
};

export const addItem = (item: Item): void => {
  const data = readData();
  data.items.push(item);
  writeData(data);
};

export const addIngredient = (ingredient: string): void => {
  const data = readData();
  if (!data.ingredients.includes(ingredient)) {
    data.ingredients.push(ingredient);
    writeData(data);
  }
};

export const addAddon = (addon: string): void => {
  const data = readData();
  if (!data.addons.includes(addon)) {
    data.addons.push(addon);
    writeData(data);
  }
};

// -------------------- DELETE FUNCTIONS --------------------

export const deleteCategory = (category: string): boolean => {
  const data = readData();
  if (data.categories[category]) {
    delete data.categories[category];
    data.items = data.items.filter((item) => item.category !== category);
    writeData(data);
    return true;
  }
  return false;
};

export const deleteSubcategory = (
  category: string,
  subcategory: string
): boolean => {
  const data = readData();
  if (data.categories[category]) {
    const index = data.categories[category].indexOf(subcategory);
    if (index !== -1) {
      data.categories[category].splice(index, 1);
      writeData(data);
      return true;
    }
  }
  return false;
};

export const deleteItemById = (id: string): boolean => {
  const data = readData();
  const index = data.items.findIndex((item) => item.id === id);
  if (index !== -1) {
    data.items.splice(index, 1);
    writeData(data);
    return true;
  }
  return false;
};

export const deleteAddon = (addon: string): boolean => {
  const data = readData();
  const index = data.addons.indexOf(addon);
  if (index !== -1) {
    data.addons.splice(index, 1);
    data.items = data.items.map((item) => ({
      ...item,
      addons: item.addons.filter((a) => a !== addon),
    }));
    writeData(data);
    return true;
  }
  return false;
};

// -------------------- UPDATE FUNCTIONS --------------------

export const updateItemById = (
  id: string,
  updatedFields: Partial<Item>
): boolean => {
  const data = readData();
  const index = data.items.findIndex((item) => item.id === id);
  if (index === -1) return false;
  data.items[index] = { ...data.items[index], ...updatedFields };
  writeData(data);
  return true;
};

export const updateCategoryName = (
  oldCategory: string,
  newCategory: string
): boolean => {
  const data = readData();
  if (!data.categories[oldCategory] || data.categories[newCategory])
    return false;
  data.categories[newCategory] = data.categories[oldCategory];
  delete data.categories[oldCategory];
  data.items = data.items.map((item) =>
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
  const index = data.categories[category].indexOf(oldSubcategory);
  if (index === -1) return false;
  data.categories[category][index] = newSubcategory;
  data.items = data.items.map((item) =>
    item.category === category && item.subcategory === oldSubcategory
      ? { ...item, subcategory: newSubcategory }
      : item
  );
  writeData(data);
  return true;
};

export const updateItemCategory = (
  id: string,
  newCategory: string
): boolean => {
  const data = readData();
  const index = data.items.findIndex((item) => item.id === id);
  if (index === -1) return false;
  data.items[index].category = newCategory;
  writeData(data);
  return true;
};

export const updateItemSubcategory = (
  id: string,
  newSubcategory: string
): boolean => {
  const data = readData();
  const index = data.items.findIndex((item) => item.id === id);
  if (index === -1) return false;
  data.items[index].subcategory = newSubcategory;
  writeData(data);
  return true;
};
