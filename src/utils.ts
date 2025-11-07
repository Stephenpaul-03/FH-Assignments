import fs from 'fs';
import path from 'path';

export interface Item {
  id: string;
  name: string;
  desc: string;
  cost: number;
  category: string;
  subcategory: string;
}

const dataFilePath = path.join(__dirname, 'data.json');


const readData = (): Item[] => {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf-8');
    return data ? JSON.parse(data) : []; 
  } catch (error) {
    return [];
  }
};


const writeData = (data: Item[]): void => {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
};


export const getItemById = (id: string): Item | undefined => {
  const items = readData();
  return items.find(item => item.id === id);
};


export const addItem = (item: Item): Item => {
  const items = readData();
  items.push(item);
  writeData(items);
  return item;
};


