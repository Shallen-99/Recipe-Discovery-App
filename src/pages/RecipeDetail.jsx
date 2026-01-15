import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";
import Spinner from "../components/Spinner";

export default function RecipeDetail() {
  const { recipeId } = useParams();
  const { data, loading } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
  );

  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (loading) return <Spinner />;

  const meal = data.meals[0];

  return (
    <div>
      <h1>{meal.strMeal}</h1>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <p>{meal.strInstructions}</p>

      <button
        onClick={() =>
          isFavorite(meal.idMeal)
            ? removeFavorite(meal.idMeal)
            : addFavorite(meal.idMeal)
        }
      >
        {isFavorite(meal.idMeal)
          ? "Remove from Favorites"
          : "Add to Favorites"}
      </button>
    </div>
  );
}
