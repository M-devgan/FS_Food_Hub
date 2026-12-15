import { recipeRepository } from '../../repositories/recipeRepository'
import { useFormFields } from '../../hooks/useFormFields'
import { recipeService } from '../../services/recipeService'
import { useAuth } from '@clerk/react'

type Recipe = {
  id: number
  name: string
  description: string
  ingredients: number[]
}

type RecipeFormProps = {
  setRecipes: React.Dispatch<React.SetStateAction<Recipe[]>>
}
/*
 * I.3 - Recipe Form Architecture
 *
 * Custom Hook: useFormFields manages form input values and resets them.
 * Service: recipeService validates input and prepares recipe data.
 * Repository: recipeRepository creates recipes and retrieves updated data.
 *
 * This separates presentation logic, business logic, and data access
 * so the component is easier to maintain and reuse.
 */
function RecipeForm({ setRecipes }: RecipeFormProps) {
const { getToken, isSignedIn } = useAuth()
const {
  value: recipeName,
  setValue: setRecipeName,
  resetValue: resetRecipeName,
} = useFormFields('')

const {
  value: recipeDescription,
  setValue: setRecipeDescription,
  resetValue: resetRecipeDescription,
} = useFormFields('')

  const addRecipe = async (event: React.FormEvent) => {
  event.preventDefault()
  if (!isSignedIn) {
    alert('Please sign in to add a recipe.')
    return
  }

  const token = await getToken()

  if (!token) {
    alert('Unable to retrieve your session. Please sign in again.')
    return
  }

  if (!recipeService.isValidRecipe(recipeName, recipeDescription)) {
    return
  }

  try {
    const newRecipe = recipeService.prepareRecipe(
      recipeName,
      recipeDescription
    )

    await recipeRepository.create(newRecipe, token)

    const updatedRecipes = await recipeRepository.getAll()
    setRecipes(updatedRecipes)

    resetRecipeName()
    resetRecipeDescription()
  } catch (error) {
    console.error("Error adding recipe:", error)
    alert("Failed to add recipe. Please try again.")
  }
}

  return (
    <form onSubmit={addRecipe}>
      <h3>Add Recipe</h3>
      
      <div>
        <label htmlFor="recipeName">Recipe Name:</label>
        <input
          id="recipeName"
          type="text"
          value={recipeName}
          onChange={(event) => setRecipeName(event.target.value)}
          placeholder="Enter recipe name"
        />
      </div>

      <div>
        <label htmlFor="recipeDescription">Description:</label>
        <textarea
            id="recipeDescription"
            value={recipeDescription}
            onChange={(event) => setRecipeDescription(event.target.value)}
            placeholder="Enter recipe description"
            rows={4}
        />
      </div>

      <button type="submit">Add Recipe</button>
    </form>
  )
}

export default RecipeForm