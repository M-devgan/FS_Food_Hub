import { prisma } from "../prismaClient.js";

// Get all favorite ingredients for a specific user
export const getFavoriteIngredients = async (userId: number) => {
  return prisma.favoriteIngredient.findMany({
    where: { userId },
    include: {
      ingredient: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};

// Add an ingredient to the user's favorites
export const addFavoriteIngredient = async (
  userId: number,
  ingredientId: number
) => {
  const ingredient = await prisma.ingredient.findUnique({
    where: { id: ingredientId },
  });

  if (!ingredient) {
    return null;
  }

  return prisma.favoriteIngredient.upsert({
    where: {
      userId_ingredientId: {
        userId,
        ingredientId,
      },
    },
    update: {},
    create: {
      userId,
      ingredientId,
    },
    include: {
      ingredient: true,
    },
  });
};

// Remove an ingredient from the user's favorites
export const removeFavoriteIngredient = async (
  userId: number,
  ingredientId: number
) => {
  return prisma.favoriteIngredient.deleteMany({
    where: {
      userId,
      ingredientId,
    },
  });
};