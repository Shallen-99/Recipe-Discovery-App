import { useFavorites } from "../context/FavoritesContext";
import { useFetch } from "../hooks/useFetch";
import RecipeCard from "../components/RecipeCard";

export default function Favorites() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
  return (
    <p className="favorites-empty">
      No favorites yet. Start browsing!
    </p>
  );
}


  return (
    <div>
        <h1>Favorites</h1>

        <div className="recipe-grid">
        {favorites.map((id) => (
            <FavoriteMeal key={id} id={id} />
        ))}
        </div>
    </div>
  );

}

function FavoriteMeal({ id }) {
  const { data } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
  );

  if (!data) return null;
  return <RecipeCard meal={data.meals[0]} />;
}
