import "dotenv/config";
import express from "express";
import cors from "cors";
import reviewRoutes from "./routes/reviewRoutes.js";
import ingredientRoutes from "./routes/ingredientRoutes.js";
import recipeRoutes from "./routes/recipeRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import favoriteIngredientRoutes from "./routes/favoriteIngredientRoutes.js";
import { clerkMiddleware } from "@clerk/express";

const app = express();
const PORT = 3000;

// Allow requests only from our React frontend
const allowedOrigins = ["http://localhost:5173"];

// CORS configuration
const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    if (origin && allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, false);
    }
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

// Apply CORS middleware
app.use(cors(corsOptions));

// Parse JSON requests
app.use(express.json());

// Clerk authentication middleware
app.use(
  clerkMiddleware({
    publishableKey: process.env.CLERK_PUBLISHABLE_KEY,
    secretKey: process.env.CLERK_SECRET_KEY,
  })
);

// Reviews API routes
app.use("/api/reviews", reviewRoutes);

// Recipes API routes
app.use("/api/recipes", recipeRoutes);

// Ingredients API routes
app.use("/api/ingredients", ingredientRoutes);

// User management API routes
app.use("/api/users", userRoutes);

// Favorite Ingredients API routes
app.use("/api/favorite-ingredients", favoriteIngredientRoutes);

// Test route
app.get("/", (_req, res) => {
  res.send("FoodieHub Backend is running!");
});

app.listen(PORT, () => {
  console.log(`Backend server is running at http://localhost:${PORT}`);
});