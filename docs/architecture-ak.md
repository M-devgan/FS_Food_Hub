# FoodieHub — Ingredients Architecture Documentation

**Contributor:** Amrinder Kaur
**Sprint:** 5
**Feature:** Ingredients, User Management, and Favorite Ingredients

## 1. Architecture Overview

FoodieHub uses a full-stack architecture that separates the frontend, backend, database, and authentication system.

The application uses:

- React and TypeScript for the frontend.
- Express and Node.js for the backend.
- PostgreSQL for persistent data storage.
- Prisma ORM for database operations.
- Clerk for user authentication.
- REST APIs for communication between frontend and backend.

This architecture improves maintainability, security, scalability, and separation of concerns.

## 2. Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B <-->|Authentication| C[Clerk]
    B --> D[Frontend Repository]
    D -->|HTTP Requests and Session Token| E[Express REST API]
    E --> F[Authentication Middleware]
    F --> G[Controllers]
    G --> H[Backend Services]
    H --> I[Prisma ORM]
    I <--> J[(PostgreSQL Database)]
    E -->|Public Ingredient Requests| G
```

The frontend communicates with the backend through REST APIs. Protected requests include a Clerk session token, which is verified before accessing personalized data.

## 3. Frontend Architecture

### 3.1 Ingredient Repository

**File:** `frontend/src/repositories/ingredientRepository.ts`

The Ingredient Repository manages communication with the backend ingredient API.

Its responsibilities include:

- Retrieving ingredients.
- Creating ingredients.
- Updating ingredients.
- Removing ingredients.

Unlike the earlier sprint implementation, ingredient data is retrieved from the backend rather than stored in a local mock dataset.

Keeping API communication in the repository separates data access from React components.

### 3.2 Ingredient Service

**File:** `frontend/src/services/ingredientService.ts`

The Ingredient Service handles frontend business logic and validation.

Its responsibilities include:

- Validating ingredient names and characteristics.
- Preparing ingredient data.
- Validating ingredient IDs before removal.

This separation prevents unnecessary business logic from being placed directly inside React components.

### 3.3 Custom Hook

**File:** `frontend/src/hooks/useFormFields.ts`

**Implemented by:** Komal

The custom hook manages reusable form input state.

It is integrated into the IngredientForm component to manage ingredient name and characteristics.

This improves code reuse and keeps presentation logic separate from business logic.

### 3.4 Ingredients Components

**Files:**

- `frontend/src/components/ingredients/ingredients.tsx`
- `frontend/src/components/ingredients/IngredientForm.tsx`

These components provide the user interface for ingredient management.

Their responsibilities include:

- Displaying ingredients.
- Adding ingredients.
- Editing ingredients.
- Removing ingredients.
- Displaying personalized favorite ingredients.
- Showing appropriate content based on authentication status.

### 3.5 Favorite Ingredient Repository

**File:** `frontend/src/repositories/favoriteIngredientRepository.ts`

This repository communicates with the protected favorite ingredients API.

It provides methods to:

- Retrieve the logged-in user's favorite ingredients.
- Add an ingredient to favorites.
- Remove an ingredient from favorites.

Each request includes a Clerk session token in the Authorization header.

## 4. Backend Architecture

### 4.1 Express Server

**File:** `backend/src/server.ts`

The Express server is the main entry point of the backend application.

Its responsibilities include:

- Configuring Express middleware.
- Configuring CORS.
- Processing JSON requests.
- Configuring Clerk authentication.
- Registering API routes.
- Running the backend on port 3000.

### 4.2 Routes

**Files:**

- `backend/src/routes/ingredientRoutes.ts`
- `backend/src/routes/userRoutes.ts`
- `backend/src/routes/favoriteIngredientRoutes.ts`

Routes define API endpoints and connect incoming requests to the appropriate controllers or handlers.

Favorite ingredient routes require authentication before allowing access to personalized data.

### 4.3 Controllers

**Files:**

- `backend/src/controllers/ingredientController.ts`
- `backend/src/controllers/favoriteIngredientController.ts`

Controllers process incoming HTTP requests, validate input, call backend services, and return appropriate HTTP responses.

This separates HTTP request handling from database operations.

### 4.4 Backend Services

**Files:**

- `backend/src/services/ingredientService.ts`
- `backend/src/services/userService.ts`
- `backend/src/services/favoriteIngredientService.ts`

Backend services manage application logic and database operations.

The User Service creates or retrieves users using their unique Clerk IDs.

The Favorite Ingredient Service retrieves, adds, and removes favorites using the authenticated user's database ID.

## 5. Authentication and User Management

### 5.1 Clerk Authentication

Clerk manages user registration, login, logout, and session authentication.

The frontend obtains a session token from Clerk and includes it in protected API requests.

The backend verifies authentication using Clerk middleware.

### 5.2 Authentication Middleware

**File:** `backend/src/middleware/authMiddleware.ts`

The authentication middleware:

1. Retrieves the authenticated Clerk user ID.
2. Rejects unauthenticated requests with HTTP 401.
3. Creates or retrieves the corresponding database user.
4. Makes the verified user available to protected route handlers.

The backend does not trust user IDs supplied directly by the frontend.

### 5.3 User Synchronization

**File:** `frontend/src/components/UserSync.tsx`

When a user signs in, the UserSync component sends an authenticated request to the backend.

The backend stores the user's unique Clerk ID in PostgreSQL if the user does not already exist.

The unique Clerk ID constraint prevents duplicate user records.

## 6. Database Architecture

**File:** `backend/prisma/schema.prisma`

PostgreSQL provides persistent storage, while Prisma manages database access and relationships.

### 6.1 Ingredient Model

Stores ingredient information.

Fields include:

- id
- name
- characteristics

### 6.2 User Model

Stores application user information.

Fields include:

- id
- clerkId
- createdAt
- updatedAt

The clerkId field is unique to prevent duplicate user records.

### 6.3 FavoriteIngredient Model

Stores the relationship between users and their favorite ingredients.

Fields include:

- userId
- ingredientId
- createdAt

A composite primary key consisting of userId and ingredientId prevents duplicate favorites for the same user.

### 6.4 Database Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ FAVORITE_INGREDIENT : saves
    INGREDIENT ||--o{ FAVORITE_INGREDIENT : belongs_to
    RECIPE ||--o{ RECIPE_INGREDIENT : contains
    INGREDIENT ||--o{ RECIPE_INGREDIENT : included_in

    USER {
        int id PK
        string clerkId UK
        datetime createdAt
        datetime updatedAt
    }

    INGREDIENT {
        int id PK
        string name
        string characteristics
    }

    FAVORITE_INGREDIENT {
        int userId PK, FK
        int ingredientId PK, FK
        datetime createdAt
    }

    RECIPE {
        int id PK
        string name
        string description
    }

    RECIPE_INGREDIENT {
        int recipeId PK, FK
        int ingredientId PK, FK
    }
```

Each user can save multiple ingredients, and each ingredient can be saved by multiple users.

Separate Prisma migrations were created for the User and FavoriteIngredient models.

## 7. API Endpoints

### Ingredient API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/ingredients | Retrieve ingredients |
| GET | /api/ingredients/:id | Retrieve a specific ingredient |
| POST | /api/ingredients | Create an ingredient |
| PUT | /api/ingredients/:id | Update an ingredient |
| DELETE | /api/ingredients/:id | Remove an ingredient |

### User API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/users/me | Retrieve or synchronize the authenticated user |

### Favorite Ingredients API

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | /api/favorite-ingredients | Retrieve personal favorites |
| POST | /api/favorite-ingredients/:ingredientId | Add a favorite |
| DELETE | /api/favorite-ingredients/:ingredientId | Remove a favorite |

The User and Favorite Ingredients endpoints require authentication.

## 8. Personalized Favorites Data Flow

```mermaid
sequenceDiagram
    actor User
    participant React as React Frontend
    participant Clerk
    participant API as Express Backend
    participant DB as PostgreSQL

    User->>React: Sign in
    React->>Clerk: Authenticate user
    Clerk-->>React: Authenticated session
    React->>API: GET /api/users/me with token
    API->>API: Verify session token
    API->>DB: Create or retrieve user
    DB-->>API: User record
    API-->>React: User information

    User->>React: Add favorite ingredient
    React->>API: POST favorite with token
    API->>API: Verify authenticated user
    API->>DB: Save user and ingredient relationship
    DB-->>API: Saved favorite
    API-->>React: Success response
    React->>API: GET personal favorites
    API->>DB: Retrieve favorites for verified user
    DB-->>API: Favorite ingredients
    API-->>React: Updated favorites
    React-->>User: Display personal favorites
```

## 9. Authenticated and Guest Experiences

### Authenticated Users

Logged-in users can:

- Browse ingredients.
- Save favorite ingredients.
- View personal favorites.
- Remove ingredients from their favorites.
- Retrieve saved favorites after refreshing the page.

### Guest Users

Guest users can:

- Browse available ingredients.
- Access public application features.
- View a message encouraging them to sign in to save favorites.

Guests cannot access protected favorite ingredient endpoints.

## 10. Security Considerations

The application implements the following security measures:

- Clerk session token verification.
- Authentication middleware for protected endpoints.
- User-specific database queries.
- Unique Clerk user IDs.
- Composite primary keys to prevent duplicate favorites.
- Input validation.
- Environment variables for sensitive credentials.
- Separation of frontend and backend responsibilities.

Clerk secret keys and database credentials must never be committed to GitHub.

## 11. Testing and Verification

The following tests were completed:

- User registration and login.
- User synchronization with PostgreSQL.
- Duplicate user prevention.
- Adding favorite ingredients.
- Removing favorite ingredients.
- Favorite persistence after refreshing.
- Guest browsing.
- Database table verification.
- Frontend and backend builds.

Testing favorite isolation using two separate user accounts is pending peer review.

## 12. Sprint 5 Architecture Improvements

Note: The Favorite Ingredients feature is implemented on the sprint5-favorite-ingredients branch and is awaiting peer review and integration into develop.

Compared with the earlier sprint architecture, the application now includes:

- Persistent PostgreSQL storage.
- Backend REST API communication.
- Prisma database models and migrations.
- Clerk authentication.
- Backend user management.
- Protected API endpoints.
- Personalized favorite ingredients.
- Authentication-aware user interfaces.

## 13. Conclusion

The FoodieHub Ingredients architecture separates presentation logic, business logic, API communication, authentication, and database operations.

The Sprint 5 improvements provide persistent data storage and personalized functionality while maintaining a usable experience for guest users.

This architecture makes the application easier to maintain, extend, and test in future development.