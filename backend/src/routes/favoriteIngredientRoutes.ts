import { Router } from "express";
import { requireAuthenticatedUser } from "../middleware/authMiddleware.js";
import * as favoriteController from "../controllers/favoriteIngredientController.js";

const router = Router();

// Require authentication for all favorite ingredient routes
router.use(requireAuthenticatedUser);

// Get the user's favorite ingredients
router.get("/", favoriteController.getFavorites);

// Add an ingredient to favorites
router.post("/:ingredientId", favoriteController.addFavorite);

// Remove an ingredient from favorites
router.delete("/:ingredientId", favoriteController.removeFavorite);

export default router;