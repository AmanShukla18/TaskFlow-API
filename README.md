# TaskFlow API

TaskFlow API is a production-ready, backend-only REST API for managing users and tasks. It is built using Node.js, TypeScript, and Express, adhering to strict clean architecture and best practices.

## 🚀 Project Overview

**Goal**: Provide a secure, scalable, and Production ready backend solution for task management.
**Key Features**:
- **Authentication**: Secure Signup & Login with JWT and Bcrypt.
- **Task Management**: Full CRUD operations with strict ownership checks.
- **Security**: Rate limiting, password hashing, and input validation.
- **Architecture**: Separated concerns (Route -> Controller -> Service).

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript (Strict Mode, ES2020)
- **Framework**: Express.js
- **Security**: `bcrypt` (Hashing), `jsonwebtoken` (Auth)
- **Utilities**: `dotenv` (Config), `express-rate-limit` (Protection)

## 🗂 Folder Structure

```
src/
 ├── config/            # Environment variable configuration
 ├── controllers/       # Request handlers (Thin layer)
 ├── errors/            # Custom error classes and handlers
 ├── middlewares/       # Auth, Validation, Rate Limiting, Async Handling
 ├── routes/            # specific route definitions
 ├── services/          # Business logic (Heavy layer)
 ├── types/             # TypeScript interfaces/types
 ├── utils/             # Utility functions (JWT helpers)
 ├── app.ts             # Express app setup and middleware integration
 └── server.ts          # Server entry point
```

## 🔄 API Flow

The application follows a structured flow for every request:
`Client Request` → `Route` → `Middleware` (Auth/Val) → `Controller` → `Service` (Business Logic) → `Response`

## 🔐 Authentication Flow

1.  **Signup**:
    - Validates email/password/role.
    - Hashes password using `bcrypt`.
    - Creates user in persistence layer.
    - Returns a signed JWT.
2.  **Login**:
    - Verifies credentials.
    - Returns a signed JWT.
3.  **Protected Routes**:
    - `auth.middleware.ts` extracts Bearer token.
    - Verifies token signature.
    - Attaches `user` to `req` object or returns 401.

## 📝 Task Module

- **Create**: Add a new task (linked to logged-in user).
- **Read**: Get all tasks for the logged-in user or a specific task (ownership check).
- **Update**: Modify task details (ownership check).
- **Delete**: Remove a task (ownership check).

**Note on Persistence**: This project uses an In-Memory persistence layer (Singleton Services) to strictly adhere to the requested tech stack without requiring an external database setup. This makes it instantly runnable and clean for interview demonstrations.

## 🏃‍♂️ How to Run Locally

1.  **Clone the Repository**
    ```bash
    git clone <repo-url>
    cd TaskFlow API
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Setup Environment Variables**
    Create a `.env` file in the root directory:
    ```env
    PORT=3000
    NODE_ENV=development
    JWT_SECRET=your_super_secret_key_change_this_in_production
    JWT_EXPIRES_IN=1d
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```

5.  **Build & Start Production**
    ```bash
    npm run build
    npm start
    ```

## 🧪 Testing

This API is designed to be tested using **Postman** or **curl**.

**Example Endpoints**:

- **POST** `/api/auth/signup`
    - Body: `{ "email": "test@test.com", "password": "password123" }`
- **POST** `/api/auth/login`
    - Body: `{ "email": "test@test.com", "password": "password123" }`
    - **Response**: Copy the `token`.
- **GET** `/api/tasks`
    - Header: `Authorization: Bearer <your_token>`
