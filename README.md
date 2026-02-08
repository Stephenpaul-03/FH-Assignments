# FH Assignments

This repository contains four assignments focused on building backend APIs, CLI tools, and mobile applications using modern technologies. Each assignment progressively builds upon concepts learned in previous ones, covering database management, API development, CLI design, and mobile app development.

---

## Tech Stack

### Backend Technologies
- **Runtime:** Node.js
- **Language:** TypeScript
- **Web Framework:** Express.js
- **Database:** MySQL
- **ORM:** Prisma
- **Input Validation:** Zod
- **CLI Framework:** Inquirer.js
- **Logging:** Winston
- **Testing:** Jest

### Mobile Technologies
- **Framework:** React Native (Android)
- **State Management:** Redux / Redux Toolkit
- **Navigation:** React Navigation
- **API Client:** Axios / Fetch

### Development Tools
- **Package Manager:** npm / yarn
- **Code Quality:** ESLint, Prettier
- **Type Safety:** TypeScript
- **Database Migration:** Prisma Migrate

---


##  Assignment Details

### 1. FH-Crud-Sim

**Purpose:** Learn and implement CRUD (Create, Read, Update, Delete) operations with database integration and API design.

**Description:**  
FH-Crud-Sim is a comprehensive CRUD application that demonstrates full database operations using Prisma ORM. It offers two interfaces:
- **Interactive CLI:** An interactive command-line interface powered by Inquirer.js for managing menu-related data
- **REST API:** A complete REST API using Express.js for programmatic access

**What It Does:**
- Manages menu items with full CRUD operations
- Handles categories, subcategories, ingredients, and addons
- Provides filtering and querying capabilities
- Includes Postman collection for API testing
- Implements centralized error handling and request validation

**Key Features:**
- Full Create, Read, Update, Delete operations
- Interactive CLI menu system
- REST API endpoints
- MySQL database integration
- Zod schema validation
- Winston logging
- Prisma migrations and schema management

**Tech Stack:**
- TypeScript, Node.js, Express, Prisma ORM, MySQL, Inquirer.js, Zod, Winston, Jest

**Project Structure:**
```
fh-crud-sim/
├── src/
│   ├── cli/              # CLI command implementations
│   ├── db/               # Database services and Prisma utilities
│   ├── errors/           # Error handling and custom error classes
│   ├── routes/           # Express route handlers
│   ├── zod/              # Schema validation definitions
│   ├── utils/            # Utility functions and logger
│   ├── index.ts          # CLI entry point
│   └── server.ts         # API server entry point
├── prisma/               # Prisma schema and migrations
└── package.json
```

**Learnings:**
- Database schema design with Prisma
- CRUD operation implementation
- CLI application development
- REST API design principles
- Input validation and error handling
- TypeScript best practices

---

### 2. FH-Menu-Manager

**Purpose:** Build a complete full-stack menu management solution with a backend API and React Native mobile application.

**Description:**  
FH-Menu-Manager extends the CRUD concepts into a production-ready full-stack application. It includes:
- **Backend API:** A robust Express.js API serving data to the mobile app
- **React Native Frontend:** A cross-platform mobile application for menu management

**What It Does:**
- Provides RESTful API endpoints for menu operations
- Serves data to React Native mobile app
- Manages items, categories, and related entities
- Supports real-time data synchronization

**Key Features:**
- RESTful API with Express.js
- React Native mobile application (iOS & Android)
- Redux state management
- Component-based UI architecture
- API integration with mobile frontend
- Shared data models between backend and frontend

**Tech Stack:**
- **Backend:** TypeScript, Node.js, Express, Prisma ORM, MySQL, Jest
- **Frontend:** React Native, Redux, TypeScript, ESLint, Prettier

**Project Structure:**
```
fh-menu-manager/
├── backend/
│   ├── src/
│   │   ├── routes/       # API route handlers
│   │   ├── db/           # Database services
│   │   ├── errors/       # Error handling
│   │   ├── utils/        # Utility functions
│   │   └── zod/          # Validation schemas
│   └── prisma/           # Database schema
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── screens/      # App screens/views
│   │   ├── redux/        # State management
│   │   ├── client/       # API client
│   │   └── utils/        # Helper functions
│   └── __tests__/        # Unit tests
└── package.json
```

**Learnings:**
- Full-stack application architecture
- API design and documentation
- React Native development
- State management patterns
- Component-based design
- Cross-platform mobile development

---

### 3. FH-Menu-Sim

**Purpose:** A React Native learning playground for experimenting with UI patterns and mobile development concepts.

**Description:**  
FH-Menu-Sim serves as a sandbox environment for learning and experimenting with React Native. It's designed to:
- Test new UI patterns and components
- Experiment with different approaches to common mobile challenges
- Practice React Native development without production constraints

**What It Does:**
- Provides a safe environment for experimentation
- Demonstrates various React Native patterns
- Tests component designs and animations
- Explores navigation and state management

**Key Features:**
- Component experimentation
- UI pattern testing
- Learning-focused structure
- No production requirements
- Flexible and exploratory

**Tech Stack:** React Native, TypeScript, Redux, Jest

**Project Structure:**
```
fh-menu-sim/
├── src/
│   ├── components/       # Experimenting with components
│   ├── screens/           # Test screens
│   ├── redux/             # State experiments
│   └── utils/            # Helper utilities
├── __tests__/             # Test files
├── android/               # Android native code
└── ios/                   # iOS native code
```

**Learnings:**
- React Native fundamentals
- Component design patterns
- Mobile-specific UI considerations
- State management in mobile apps
- Performance optimization techniques

---

### 4. FH-Promotion-Manager

**Purpose:** Design and implement a promotion management system using full-stack principles.

**Description:**  
FH-Promotion-Manager demonstrates advanced full-stack development by implementing:
- **Backend API:** A specialized API for managing promotional content
- **React Native Frontend:** A mobile interface for promotion management

**What It Does:**
- Creates and manages promotional campaigns
- Handles promotion rules and constraints
- Provides API for promotional data
- Delivers promotional content to mobile users

**Key Features:**
- Promotion lifecycle management
- Rule-based promotion system
- RESTful API endpoints
- Cross-platform mobile access
- Data validation and integrity
- Clean architecture separation

**Tech Stack:**
- **Backend:** TypeScript, Node.js, Prisma ORM, MySQL
- **Frontend:** React Native, TypeScript, Redux

**Project Structure:**
```
fh-promotion-manager/
├── backend/
│   ├── src/
│   │   ├── routes/       # API endpoints
│   │   ├── services/     # Business logic
│   │   └── utils/        # Helper functions
│   └── prisma/           # Database schema
├── frontend/
│   ├── src/
│   │   ├── components/   # UI components
│   │   ├── screens/       # App screens
│   │   └── utils/         # Helpers
│   └── assets/           # Static assets
└── package.json
```

**Learnings:**
- Complex business logic implementation
- Promotion system design patterns
- Full-stack data flow
- Mobile UI for business applications
- Database design for promotional data

---

## Configuration

### Database Setup

Create a `.env` file in each project with your database credentials:

```env
DATABASE_URL="mysql://username:password@localhost:3306/database_name"
```

### Environment Variables

Each project may have additional environment variables. Refer to individual project READMEs for details.

---

## License

All assignments are licensed under the MIT License. See individual project LICENSE files for details.

