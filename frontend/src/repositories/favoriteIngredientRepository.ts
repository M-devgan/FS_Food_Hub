const API_URL = "http://localhost:3000/api/favorite-ingredients";

export interface FavoriteIngredient {
  userId: number;
  ingredientId: number;
  createdAt: string;
  ingredient: {
    id: number;
    name: string;
    characteristics: string;
  };
}

// Get the logged-in user's favorite ingredients
export const getFavorites = async (
  token: string
): Promise<FavoriteIngredient[]> => {
  const response = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to load favorite ingredients");
  }

  return response.json();
};

// Add an ingredient to favorites
export const addFavorite = async (
  ingredientId: number,
  token: string
): Promise<FavoriteIngredient> => {
  const response = await fetch(`${API_URL}/${ingredientId}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to add favorite ingredient");
  }

  return response.json();
};

// Remove an ingredient from favorites
export const removeFavorite = async (
  ingredientId: number,
  token: string
): Promise<void> => {
  const response = await fetch(`${API_URL}/${ingredientId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to remove favorite ingredient");
  }
};