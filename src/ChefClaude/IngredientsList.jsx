export default function IngredientsList({ ingredients, toggleRecipeShown }) {
  const ingredientlist = ingredients.map((ingredient) => (
    <li key={ingredient}>{ingredient}</li>
  ));
  return (
    <div>
      <section>
        <div className="ingredients">
          <h2 className="ingredients-header">Ingredients on Hand</h2>
          <ul className="ingredients-list">{ingredientlist}</ul>

          {ingredients.length > 3 && (
            <div className="get-recipe-container">
              <div>
                <h3>Ready for a recipe?</h3>
                <p>Generate a recipe from your list of ingredients.</p>
              </div>
              <button onClick={toggleRecipeShown}>Get a recipe</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
