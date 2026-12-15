import type { Recipe } from "../types/Recipe";

const API_URL = "http://localhost:3000/api/recipes";

export const recipeRepository = {
  // GET: Retrieve all recipes from the backend
  async getAll(token?: string | null): Promise<Recipe[]> {
    const response = await fetch(API_URL, {
      headers: token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {},
    });

    if (!response.ok) {
      throw new Error("Failed to retrieve recipes");
    }

    return response.json();
  },

  // POST: Create a recipe in the database
  async create(recipe: Omit<Recipe, "id">, token: string): Promise<Recipe> {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(recipe),
    });

    if (!response.ok) {
      throw new Error("Failed to create recipe");
    }

    return response.json();
  },

    // PUT: Update an existing recipe in the database
  async update(
    id: number,
    updatedRecipe: Partial<Recipe>,
    token: string
  ): Promise<Recipe> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(updatedRecipe),
    });

    if (!response.ok) {
      throw new Error("Failed to update recipe");
    }

    return response.json();
  },

  // DELETE: Remove a recipe from the database
  async delete(id: number, token: string): Promise<void> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${token}`,
    },
  });;

    if (!response.ok) {
      throw new Error("Failed to delete recipe");
    }
  },
};