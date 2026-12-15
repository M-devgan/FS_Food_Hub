import type { Request, Response, NextFunction } from "express";
import * as favoriteService from "../services/favoriteIngredientService.js";
import { validateIngredientId } from "../validation/ingredientSchema.js";

// Get the logged-in user's favorite ingredients
export const getFavorites = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = res.locals.user.id;

    const favorites =
      await favoriteService.getFavoriteIngredients(userId);

    res.status(200).json(favorites);
  } catch (error) {
    next(error);
  }
};

// Add an ingredient to favorites
export const addFavorite = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!validateIngredientId(req.params.ingredientId)) {
      res.status(400).json({
        error: "Invalid ingredient ID",
      });
      return;
    }

    const userId = res.locals.user.id;
    const ingredientId = Number(req.params.ingredientId);

    const favorite = await favoriteService.addFavoriteIngredient(
      userId,
      ingredientId
    );

    if (!favorite) {
      res.status(404).json({
        error: "Ingredient not found",
      });
      return;
    }

    res.status(200).json(favorite);
  } catch (error) {
    next(error);
  }
};

// Remove an ingredient from favorites
export const removeFavorite = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!validateIngredientId(req.params.ingredientId)) {
      res.status(400).json({
        error: "Invalid ingredient ID",
      });
      return;
    }

    const userId = res.locals.user.id;
    const ingredientId = Number(req.params.ingredientId);

    await favoriteService.removeFavoriteIngredient(
      userId,
      ingredientId
    );

    res.status(204).send();
  } catch (error) {
    next(error);
  }
};