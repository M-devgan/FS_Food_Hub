import './App.css'
import RecipeList from './components/recipelist/recipelist'
import IngredientsList from './components/ingredients/ingredients'
import Reviews from './components/reviews/reviews'
import { BrowserRouter, Routes, Route, Navigate, NavLink } from 'react-router-dom'
import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'

function App() {
  return (
    <BrowserRouter>
      <header>
        <h1>FoodieHub</h1>
        <p>Discover recipes, ingredients, and reviews</p>

        <nav>
          <NavLink to="/recipes">Recipes</NavLink>
          <NavLink to="/ingredients">Ingredients</NavLink>
          <NavLink to="/reviews">Reviews</NavLink>

          <Show when="signed-out">
            <SignInButton mode="modal">
              <button type="button" className="nav-button">
                Sign In
              </button>
            </SignInButton>

            <SignUpButton mode="modal">
              <button type="button" className="nav-button">
                Sign Up
              </button>
            </SignUpButton>
          </Show>

          <Show when="signed-in">
            <UserButton />
          </Show>
        </nav>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={<Navigate to="/recipes" replace />}
          />

          <Route
            path="/recipes"
            element={<RecipeList />}
          />

          <Route
            path="/ingredients"
            element={<IngredientsList />}
          />

          <Route
            path="/reviews"
            element={<Reviews />}
          />

          <Route
            path="*"
            element={<h2>Page Not Found</h2>}
          />
        </Routes>
      </main>

      <footer>
        <p>Created by Komal, Amrinder, and Muskan</p>
      </footer>
    </BrowserRouter>
  )
}

export default App