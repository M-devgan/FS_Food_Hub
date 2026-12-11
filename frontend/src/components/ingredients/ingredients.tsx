import { useState, useEffect } from "react";
import { useAuth } from "@clerk/react";
import IngredientForm from "./IngredientForm";
import { ingredientRepository } from "../../repositories/ingredientRepository";
import { ingredientService } from "../../services/ingredientService";
import * as favoriteRepository from "../../repositories/favoriteIngredientRepository";
import { useCookingStats } from "../../hooks/useCookingStats";
import type { Ingredient } from "../../types/Ingredient";

function IngredientsList() {
  const { recipesCooked, addRecipeCooked } = useCookingStats();
  const { isLoaded, isSignedIn, getToken, userId } = useAuth();

  const [ingredients, setIngredients] = useState<Ingredient[]>([]);

  // Favorite ingredients state
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [favoriteOwner, setFavoriteOwner] = useState<string | null>(null);
  const [favoriteError, setFavoriteError] = useState("");
  const [favoriteBusy, setFavoriteBusy] = useState(false);

  // State for editing ingredients
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editCharacteristics, setEditCharacteristics] = useState("");

  // Load ingredients from the backend
  useEffect(() => {
    ingredientRepository.getAll()
      .then(setIngredients)
      .catch((error) => {
        console.error("Failed to load ingredients:", error);
      });
  }, []);

  // Load favorites for the authenticated user
  useEffect(() => {
    let cancelled = false;

    setFavoriteIds([]);
    setFavoriteOwner(null);
    setFavoriteError("");

    if (!isLoaded || !isSignedIn || !userId) {
      return;
    }

    const loadFavorites = async () => {
      try {
        const token = await getToken();

        if (!token) {
          throw new Error("Authentication required");
        }

        const favorites = await favoriteRepository.getFavorites(token);

        if (!cancelled) {
          setFavoriteIds(
            favorites.map((favorite) => favorite.ingredientId)
          );
          setFavoriteOwner(userId);
        }
      } catch (error) {
        if (!cancelled) {
          setFavoriteError("Unable to load favorite ingredients.");
          console.error(error);
        }
      }
    };

    void loadFavorites();

    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, getToken, userId]);

  // Only display favorites belonging to the current user
  const favoritesReady =
    Boolean(isSignedIn && userId && favoriteOwner === userId);

  const favoriteIngredients = favoritesReady
    ? ingredients.filter((ingredient) =>
        favoriteIds.includes(ingredient.id)
      )
    : [];

  // Add or remove a favorite ingredient
  const toggleFavorite = async (ingredientId: number) => {
    if (!favoritesReady || favoriteBusy) {
      return;
    }

    try {
      setFavoriteBusy(true);
      setFavoriteError("");

      const token = await getToken();

      if (!token) {
        throw new Error("Authentication required");
      }

      if (favoriteIds.includes(ingredientId)) {
        await favoriteRepository.removeFavorite(
          ingredientId,
          token
        );
      } else {
        await favoriteRepository.addFavorite(
          ingredientId,
          token
        );
      }

      const favorites = await favoriteRepository.getFavorites(token);

      setFavoriteIds(
        favorites.map((favorite) => favorite.ingredientId)
      );
    } catch (error) {
      setFavoriteError("Unable to update favorite ingredients.");
      console.error(error);
    } finally {
      setFavoriteBusy(false);
    }
  };

  // Remove an ingredient
  const removeIngredient = async (id: number) => {
    if (!ingredientService.canRemoveIngredient(id)) {
      return;
    }

    try {
      await ingredientRepository.remove(id);

      setIngredients(await ingredientRepository.getAll());

      setFavoriteIds((previous) =>
        previous.filter((favoriteId) => favoriteId !== id)
      );
    } catch (error) {
      console.error("Failed to remove ingredient:", error);
    }
  };

  // Start editing an ingredient
  const startEditing = (ingredient: Ingredient) => {
    setEditingId(ingredient.id);
    setEditName(ingredient.name);
    setEditCharacteristics(ingredient.characteristics);
  };

  // Save updated ingredient to the database
  const saveIngredient = async (id: number) => {
    if (
      !ingredientService.isValidIngredient(
        editName,
        editCharacteristics
      )
    ) {
      return;
    }

    try {
      await ingredientRepository.update(id, {
        name: editName.trim(),
        characteristics: editCharacteristics.trim(),
      });

      setIngredients(await ingredientRepository.getAll());
      setEditingId(null);
    } catch (error) {
      console.error("Failed to update ingredient:", error);
    }
  };

  return (
    <section className="ingredients-list">
      <h2>Recipe Ingredients</h2>

      <div className="shared-state">
        <p>Recipes Cooked: {recipesCooked}</p>

        <button
          type="button"
          onClick={addRecipeCooked}
        >
          Add One
        </button>
      </div>

      {/* My Favorite Ingredients section */}
      <section className="favorite-ingredients">
        <h2>❤️ My Favorite Ingredients</h2>

        {!isLoaded ? (
          <p>Loading authentication...</p>
        ) : !isSignedIn ? (
          <p>Sign in to save and view your favorite ingredients.</p>
        ) : favoriteError && !favoritesReady ? (
          <p role="alert">{favoriteError}</p>
        ) : !favoritesReady ? (
          <p>Loading your favorite ingredients...</p>
        ) : favoriteIngredients.length === 0 ? (
          <p>You have no favorite ingredients yet.</p>
        ) : (
          <div className="ingredient-cards">
            {favoriteIngredients.map((ingredient) => (
              <article
                className="ingredient-card"
                key={ingredient.id}
              >
                <div className="ingredient-image">
                  <span>❤️</span>
                </div>

                <div className="ingredient-content">
                  <h3>{ingredient.name}</h3>
                  <p>{ingredient.characteristics}</p>

                  <button
                    type="button"
                    disabled={favoriteBusy}
                    onClick={() => toggleFavorite(ingredient.id)}
                  >
                    Remove from Favorites
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {favoriteError && favoritesReady && (
          <p role="alert">{favoriteError}</p>
        )}
      </section>

      <IngredientForm setIngredients={setIngredients} />

      <div className="ingredient-cards">
        {ingredients.map((ingredient) => (
          <article className="ingredient-card" key={ingredient.id}>
            <div className="ingredient-image">
              <span>🥗</span>
            </div>

            <div className="ingredient-content">
              {editingId === ingredient.id ? (
                <>
                  <input
                    type="text"
                    aria-label="Edit ingredient name"
                    value={editName}
                    onChange={(event) =>
                      setEditName(event.target.value)
                    }
                  />

                  <textarea
                    aria-label="Edit ingredient characteristics"
                    value={editCharacteristics}
                    onChange={(event) =>
                      setEditCharacteristics(event.target.value)
                    }
                  />

                  <button
                    type="button"
                    onClick={() => saveIngredient(ingredient.id)}
                  >
                    Save
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <h3>{ingredient.name}</h3>
                  <p>{ingredient.characteristics}</p>

                  {isSignedIn && (
                    <button
                      type="button"
                      disabled={!favoritesReady || favoriteBusy}
                      onClick={() => toggleFavorite(ingredient.id)}
                    >
                      {favoritesReady &&
                      favoriteIds.includes(ingredient.id)
                        ? "❤️ Remove from Favorites"
                        : "🤍 Add to Favorites"}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => startEditing(ingredient)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => removeIngredient(ingredient.id)}
                  >
                    Remove
                  </button>
                </>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default IngredientsList;