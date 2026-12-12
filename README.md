# FoodieHub

FoodieHub is a full-stack web application that allows users to browse recipes, manage ingredients, write reviews, and access personalized features using Clerk authentication.

## Technologies Used

- React
- TypeScript
- Vite
- Node.js
- Express
- PostgreSQL
- Prisma
- Clerk Authentication

## Local Setup

### 1. Prerequisites

Make sure the following software is installed:

- Node.js 24 LTS and npm
- Git
- PostgreSQL
- pgAdmin (optional)
- Visual Studio Code (optional)
- Access to the team's Clerk development application

### 2. Clone the Repository

```bash
git clone https://github.com/M-devgan/FS_Food_Hub.git
cd FS_Food_Hub
git switch develop
```

### 3. Install Project Dependencies

From the project root, run:

```bash
npm ci
```

FoodieHub uses npm workspaces to manage frontend and backend dependencies through a shared package-lock.json file.

### 4. Configure the Database

Open pgAdmin or another PostgreSQL client and create a local database named:

```text
foodhub_dev
```

Make sure the PostgreSQL server is running.

### 5. Configure Backend Environment Variables

Create a `.env` file inside the backend folder.

Add the following environment variables:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/foodhub_dev"
CLERK_PUBLISHABLE_KEY=YOUR_CLERK_PUBLISHABLE_KEY
CLERK_SECRET_KEY=YOUR_CLERK_SECRET_KEY
```

Replace the placeholders with your PostgreSQL credentials and the team's Clerk development keys.

Never commit actual credentials or secret keys to GitHub.

### 6. Set Up Prisma

From the project root, run:

```bash
cd backend
npx prisma generate
npx prisma migrate deploy
```

To populate a new local database with sample data, run:

```bash
npx prisma db seed
```

These commands generate the Prisma client, apply database migrations, and populate the database with sample data.

### 7. Start the Backend

From the backend folder, run:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:3000
```

Keep this terminal running.

### 8. Open the Frontend

Open a second terminal from the project root.

```bash
cd frontend
```

Frontend dependencies were already installed in Step 3.

### 9. Configure Frontend Environment Variables

Create a `.env.local` file inside the frontend folder.

Add the following environment variable:

```env
VITE_CLERK_PUBLISHABLE_KEY=YOUR_CLERK_PUBLISHABLE_KEY
```

Use the publishable key from the same Clerk application configured in the backend.

### 10. Start the Frontend

From the frontend folder, run:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

Keep both frontend and backend terminals running while using the application.

### 11. Verify the Application

After starting the application:

- Confirm that the frontend and backend are running.
- Browse recipes, ingredients, and reviews.
- Register or sign in using Clerk.
- Verify that authenticated features work correctly.
- Confirm that user records are stored in PostgreSQL.
- Sign out and verify that guest browsing remains available.

### 12. Build the Application

To verify that both applications compile successfully, run the following commands from the project root:

```bash
npm run build --workspace=backend
npm run build --workspace=frontend
```

## Troubleshooting

### Database Connection Issues

- Make sure PostgreSQL is running.
- Verify the database name, username, password, and port.
- Check the DATABASE_URL environment variable.

### Authentication Issues

- Verify that the Clerk environment variables are configured correctly.
- Make sure the frontend and backend use the same Clerk application.
- Restart both development servers after changing environment variables.

### Prisma Issues

From the backend folder, run:

```bash
npx prisma generate
npx prisma migrate deploy
```

### Dependency Installation Issues

Stop any running development servers and run the following command from the project root:

```bash
npm ci
```

### Port Conflicts

Make sure the following ports are available:

- Frontend: 5173
- Backend: 3000
- PostgreSQL: 5432

## Security Notes

- Never commit `.env` or `.env.local` files containing credentials.
- Keep the Clerk secret key on the backend only.
- Protected API requests must include a valid Clerk session token.
- Use development credentials for local testing.
- Do not share database passwords or secret keys publicly.