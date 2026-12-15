import { prisma } from "../prismaClient.js";
import type {
  Recipe as RecipeRecord,
  RecipeIngredient,
} from "../generated/prisma/client.js";

type RecipeWithIngredients = RecipeRecord & {
  recipeIngredients: RecipeIngredient[];
};

export const recipeService = {
  // Get all recipes
  async getAllRecipes(clerkUserId: string | null) {
  const recipes: RecipeWithIngredients[] = await prisma.recipe.findMany({
    where: clerkUserId
      ? {
          OR: [
            { clerkUserId },
            { clerkUserId: null },
          ],
        }
      : {
          clerkUserId: null,
        },
    include: {
      recipeIngredients: true,
    },
  });

    return recipes.map((recipe) => ({
      id: recipe.id,
      name: recipe.name,
      description: recipe.description,
      ingredients: recipe.recipeIngredients.map(
        (item: RecipeIngredient) => item.ingredientId
      ),
    }));
  },

  // Create a new recipe
  async createRecipe(
    name: string,
    description: string,
    clerkUserId: string,
    ingredients: number[] = []
  ) {
    const recipe: RecipeWithIngredients = await prisma.recipe.create({
      data: {
        name,
        description,
        clerkUserId,
        recipeIngredients: {
          create: ingredients.map((ingredientId) => ({
            ingredient: {
              connect: { id: ingredientId },
            },
          })),
        },
      },
      include: {
        recipeIngredients: true,
      },
    });

    return {
      id: recipe.id,
      name: recipe.name,
      description: recipe.description,
      ingredients: recipe.recipeIngredients.map(
        (item: RecipeIngredient) => item.ingredientId
      ),
    };
  },

  // Update an existing recipe
async updateRecipe(
  id: number,
  name: string,
  description: string,
  clerkUserId: string
) {
  const recipe = await prisma.recipe.update({
    where: {
      id,
      clerkUserId,
    },
    data: {
      name,
      description,
    },
    include: {
      recipeIngredients: true,
    },
  });

  return {
    id: recipe.id,
    name: recipe.name,
    description: recipe.description,
    ingredients: recipe.recipeIngredients.map(
      (item: RecipeIngredient) => item.ingredientId
    ),
  };
},

  // Delete a recipe
async deleteRecipe(id: number, clerkUserId: string) {
  return prisma.recipe.delete({
    where: {
      id,
      clerkUserId,
    },
  });
  },
};