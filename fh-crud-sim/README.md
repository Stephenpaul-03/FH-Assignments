# CRUD-Sim

A simple **command-line interface (CLI)** application built with **Node.js**, **TypeScript**, and **Prisma ORM**, for managing menu-like data such as **Items**, **Categories**, **Subcategories**, **Ingredients**, and **Addons**.
It supports full **Create, Read, Update, and Delete (CRUD)** operations through an interactive CLI powered by **Inquirer.js**, with data stored in a **MySQL database**.

The project also includes a **REST API version**, built using **Node.js + Express**, allowing the same operations to be performed through HTTP requests (perfect for testing via Postman).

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

* ### **API-ready**

  * The project can also be run as a REST API with Express.
  * Every Prisma function from `utils-db.ts` maps directly to an HTTP route.
  * Includes a **Postman collection** for automated endpoint testing.

* ### **Validation**

  * Zod-powered input validation across all routes for reliable API behavior.
  * Every request body, params, and query is validated before reaching business logic.

* ### **Error Handling**

  * Centralized error management using a global AppError system.
  * All API errors return consistent JSON: code, message, http, and details.
  * Custom error codes defined in one file for easy maintenance and extension.
  * Automatic mapping of validation, database, and logic failures to structured responses.
  * Unified global error handler with Winston logging for clean, production-ready logs.

## Tech Stack

| Layer         | Tool        |
| ------------- | ----------- |
| Language      | TypeScript  |
| CLI Framework | Inquirer.js |
| Web Framework | Express     |
| ORM           | Prisma      |
| Validation    | Zod         |
| Logging       | Winston      |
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

Add your MySQL connection string:

```env
DATABASE_URL="mysql://<username>:<password>@localhost:3306/crud_sim"
```

Example:

```env
DATABASE_URL="mysql://root:password@localhost:3306/crud_sim"
```


### 4. Initialize Prisma

Generate the Prisma client:

```bash
npx prisma generate
```

Apply the schema to the database:

```bash
npx prisma migrate deploy
```

If this is your first migration:

```bash
npx prisma migrate dev --name init
```

This will create all necessary tables like:
`Category`, `Subcategory`, `Item`, `Ingredient`, `Addon`, `ItemIngredient`, and `ItemAddon`.


### 5. (Optional) Seed the Database

You can populate the database with sample data using the provided **dataset.sql** file (in the parent directory):

```bash
mysql -u root -p crud_sim < ../dataset.sql
```

This seeds your tables with categories, items, subcategories, and relations for testing.

### 6. Start the CLI Version

If you want to use the CLI-based app:

```bash
npx ts-node src/index.ts
```

You’ll get an interactive menu to:

* Create, Read, Update, and Delete Items, Categories, Subcategories, Ingredients, and Addons.


### 7. Run the API Server

To use the Express REST API version:

```bash
npx ts-node src/server.ts
```

This starts the API at:

```
http://localhost:3000
```

### 8. Test the API with Postman

A **Postman collection file** is included in the **parent directory** (`../CRUD-Sim.postman_collection.json`).

#### Steps to test:

1. Open **Postman**.
2. Go to **File → Import**.
3. Select the file:
   `../CRUD-Sim.postman_collection.json`
4. Once imported, you’ll see requests grouped by modules:

   * **Items**
   * **Categories**
   * **Subcategories**
   * **Ingredients**
   * **Addons**
5. Make sure your server is running (`npm run dev` or `npx ts-node src/server.ts`).
6. Test endpoints like:

   * `GET /api/items`
   * `POST /api/categories`
   * `PUT /api/ingredients`
   * `DELETE /api/subcategories/:category/:name?action=cascade`

Each route is mapped 1:1 to the Prisma utility functions.

### 9. (Optional) Reset and Reseed the Database

If you want to completely wipe your database and reload everything cleanly:

```bash
mysql -u root -p -e "DROP DATABASE crud_sim; CREATE DATABASE crud_sim;"
npx prisma migrate deploy
mysql -u root -p crud_sim < ../dataset.sql
```


## File Structure

```
.
├── CRUD-Sim.postman_collection.json
├── dataset.sql
├── LICENSE
├── package.json
├── package-lock.json
├── prisma
│   ├── migrations
│   └── schema.prisma
├── prisma.config.ts
├── README.md
├── src
│   ├── cli
│   │   ├── createItem.ts
│   │   ├── deleteItem.ts
│   │   ├── readItems.ts
│   │   └── updateItem.ts
│   ├── db
│   │   ├── addon.services.ts
│   │   ├── categories.services.ts
│   │   ├── dbUtils.ts
│   │   ├── ingredients.services.ts
│   │   ├── item.services.ts
│   │   └── subcategory.services.ts
|   ├── errors
│   │   ├── appError.ts
│   │   ├── errorCodes.ts
│   │   ├── errorHandler.ts
│   │   └── errorInfo.ts
│   ├── routes
│   │   ├── addons.ts
│   │   ├── categories.ts
│   │   ├── ingredients.ts
│   │   ├── items.ts
│   │   └── subcategories.ts
│   ├── utils
│   │   ├── logger.ts
│   ├── zod
│   │   ├── api
│   │   |    ├── api.addon.schema.ts
│   │   |    ├── api.category.schema.ts
│   │   |    ├── api.ingredient.schema.ts
│   │   |    ├── api.item.schema.ts
│   │   |    └── api.subcategory.schema.ts
│   │   ├── cli
│   │   |    ├── cli.common.schema.ts
│   │   |    ├── cli.item.schema.ts
│   │   |    ├── cli.update.schema.ts
│   ├── index.ts
│   └── server.ts
├── tsconfig.json

```

## License

This project is licensed under the **MIT License**.
See the [LICENSE](./LICENSE) file for details.
