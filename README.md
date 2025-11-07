# CRUD-Sim

A simple command-line interface (CLI) application built with Node.js and TypeScript to manage items. It allows you to **create** and **delete** items, categories, and subcategories, with data stored in a `data.json` file.

## Features

- **Create**: Add new items to the list by providing an ID, name, description, cost, category, and subcategory.
- **Delete**: Remove items by ID, or delete categories or subcategories.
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

## Available Actions

* **Create a new item**: You can add a new item by providing the required details (ID, name, description, cost, category, and subcategory).
* **Delete an item**: Remove an item by providing its ID.
* **Delete a category**: Remove an entire category.
* **Delete an item from a subcategory**: Remove a specific item from a subcategory.
* **Exit**: Close the application.

## File Structure

```
├── src/
│   ├── utils.ts       # Functions for interacting with data (creating, deleting, reading items, categories)
│   ├── data.json      # Stores item data
│   └── cli.ts         # Main CLI application
├── operations/
│   ├── createItem.ts  # Logic for creating an item
│   ├── deleteItem.ts  # Logic for deleting an item, category, or subcategory
├── package.json       # Project dependencies and scripts
└── tsconfig.json      # TypeScript configuration
```

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.
