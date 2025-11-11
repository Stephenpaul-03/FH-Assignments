# CRUD-Sim

A simple **command-line interface (CLI)** application built with **Node.js**, **TypeScript**, and **Prisma ORM**, for managing menu-like data such as **Items**, **Categories**, **Subcategories**, **Ingredients**, and **Addons**.
It supports full **Create, Read, Update, and Delete (CRUD)** operations through an interactive CLI powered by **Inquirer.js**, with data stored in a **MySQL database**.

## Features

* ### **Create**

  * Add new Items with name, description, cost, category, subcategory, ingredients, and addons.
  * Add or manage Categories, Subcategories, Ingredients, and Addons directly.

* ### **Read**

  * View all Items, or filter them by Category, Subcategory, Ingredients, or Addons.
  * Retrieve detailed information about a specific Item by ID.

* ### **Update**

  * Edit existing Items, including all details and relationships.
  * Rename Categories, Subcategories, Ingredients, or Addons easily.

* ### **Delete**

  * Remove Items, Categories, Subcategories, Ingredients, or Addons.
  * Safe deletions with proper foreign key cleanup using Prisma transactions.
  * Cascade delete or reassign Categories/Subcategories interactively.

* ### **Database-driven**

  * All data is persisted in a MySQL database through Prisma ORM.
  * Prisma schema and migrations make it easy to sync the database structure.

## Tech Stack

| Layer         | Tool        |
| ------------- | ----------- |
| Language      | TypeScript  |
| CLI Framework | Inquirer.js |
| ORM           | Prisma      |
| Database      | MySQL       |
| Runtime       | Node.js     |

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/Stephenpaul-03/CRUD-Sim.git
cd CRUD-Sim
```

### 2. Install dependencies

```bash
npm install
```

or

```bash
yarn install
```

### 3. Set up the Database

You’ll need a **MySQL** instance running locally or remotely.
Create a database for the project (e.g. `crud_sim`):

```sql
CREATE DATABASE crud_sim;
```

Then create a `.env` file in the project root:

```bash
touch .env
```

Add your MySQL connection string inside `.env`:

```env
DATABASE_URL="mysql://<username>:<password>@localhost:3306/crud_sim"
```

> Example:
> `DATABASE_URL="mysql://root:password@localhost:3306/crud_sim"`


### 4. Set up Prisma

Generate the Prisma client:

```bash
npx prisma generate
```

Apply the schema and create database tables:

```bash
npx prisma migrate deploy
```

> If setting up for the first time:
>
> ```bash
> npx prisma migrate dev --name init
> ```

This will create all necessary tables like:
`Category`, `Subcategory`, `Item`, `Ingredient`, `Addon`, `ItemIngredient`, and `ItemAddon`.


### 5. (Optional) Populate sample data

You can use the provided SQL dataset for testing:

```bash
mysql -u root -p crud_sim < dataset.sql
```

Or manually insert test records using your CLI once it’s running.

### 6. Run the CLI

Start the app using:

```bash
npx ts-node src/cli.ts
```

You’ll get an interactive menu to:

* Create / Read / Update / Delete Items, Categories, Subcategories, Ingredients, and Addons.


## File Structure

```
├── prisma/
│   ├── schema.prisma       # Prisma schema definition for the DB
│   ├── migrations/         # Prisma migrations folder
│
├── src/
│   ├── utils-db.ts         # Database interaction logic (CRUD using Prisma)
│   ├── cli.ts              # Main CLI entry point
│
├── operations/
│   ├── createItem.ts       # Logic for creating new records
│   ├── readItem.ts         # Logic for viewing items
│   ├── updateItem.ts       # Logic for updating records
│   ├── deleteItem.ts       # Logic for deleting records
│
├── dataset.sql             # Optional sample dataset to seed the DB
├── package.json            # Project dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── .env                    # Database URL
└── README.md               # Project documentation
```

## License

This project is licensed under the **MIT License**.
See the [LICENSE](./LICENSE) file for more information.
