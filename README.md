# CRUD-Sim

A simple command-line interface (CLI) application built with Node.js and TypeScript to manage items. It allows you to **create**,**read**, **update**, and **delete** items, categories, and subcategories, with data stored in a `data.json` file.

## Features

- **Create**: Add new items to the JSON file by specifying an ID, name, description, cost, category, and subcategory.
- **Read**: Retrieve items from the JSON file by ID, view all items, or filter items by category.
- **Update**: Modify existing items, including their details, category, or subcategory.
- **Delete**: Remove items by ID, or delete entire categories or subcategories from the JSON file.
- Data is stored in a local `data.json` file.

## Requirements

- **Node.js** 
- **npm** or **yarn** (for package management)

## Installation

1. Clone this repository to your local machine:
    
    ```bash
    git clone https://github.com/Stephenpaul-03/CRUD-Sim.git
    ```
    
2. Navigate to the project folder:
    
    ```bash
    cd CRUD-Sim
    ```
    
3. Install the dependencies:
    
    ```bash
    npm install
    ```
    or if you use yarn:
    ```bash
    yarn install
    ```

## Usage

To run the CLI and manage items, execute the following command:

```bash
npx ts-node src/cli.ts
````

## File Structure

```
├── src/
│   ├── utils.ts       # Functions for interacting with data (creating, reading, updating, deleting )
│   ├── data.json      # Stores item data
│   └── cli.ts         # Main CLI application
├── operations/
│   ├── createItem.ts  # Logic for creating an item
│   ├── deleteItem.ts  # Logic for deleting an item, category, or subcategory
│   ├── readItem.ts    # Logic for reading an item
│   ├── updateItem.ts  # Logic for updating an item, category, or subcategory
├── package.json       # Project dependencies and scripts
└── tsconfig.json      # TypeScript configuration
```

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.
