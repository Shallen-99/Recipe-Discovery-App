import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import RecipeCard from "../components/RecipeCard";
import Spinner from "../components/Spinner";

export default function Category() {
  const { categoryName } = useParams();
  const { data, loading } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
  );

  if (loading) return <Spinner />;

return (
  <div>
    <h1>{categoryName}</h1>

    <div className="recipe-grid">
      {data.meals.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} />
      ))}
    </div>
  </div>
);

}
