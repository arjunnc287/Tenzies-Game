import { useState } from "react";
import CloudRecipe from "./CloudRecipe";

import cheflogo from "../assets/chef.png";
import "./App.css";
import IngredientsList from "./IngredientsList";
function App() {
  const [ingredients, setIngredients] = useState([
    "all the main spices",
    "pasta",
    "ground beef",
    "tomato paste",
  ]);
  const [recipeShown, setRecipeShown] = useState(false);

  function toggleRecipeShown() {
    setRecipeShown((prevShown) => !prevShown);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newIngredient = formData.get("ingredient");
    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
    console.log(newIngredient);
  }

  return (
    <>
      <nav className="nav">
        <img src={cheflogo} className="headicon" alt="Chef Claude Logo" />
        <h1 className="header">Chef Claude</h1>
      </nav>
      <main>
        <form className="searchform " onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="e.g. oregano"
            className="searchbar"
            name="ingredient"
          />
          <button type="submit" className="searchbutton">
            + Add Ingredient
          </button>
        </form>

        {ingredients.length > 0 && (
          <IngredientsList
            ingredients={ingredients}
            toggleRecipeShown={toggleRecipeShown}
          />
        )}
        {recipeShown && <CloudRecipe />}
      </main>
    </>
  );
}
export default App;
