import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  Utensils,
  ListChecks,
} from "lucide-react";

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // automatically changes routes 

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getRecipeDetails = async () => {
      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        const data = await response.json();

        setRecipe(data.meals ? data.meals[0] : null);
      } catch (error) {
        console.error("Error fetching recipe:", error);
      } finally {
        setLoading(false);
      }
    };

    getRecipeDetails();
  }, [id]);

  const getIngredients = () => {
    const ingredients = [];

    if (!recipe) return ingredients;

    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];

      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient,
          measure: measure || "",
        });
      }
    }

    return ingredients;
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-amber-50">
        <p className="text-xl text-gray-600">
          Loading recipe... 🍳
        </p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold">Recipe not found 😢</h2>

        <button
          onClick={() => navigate("/")}
          className="rounded-lg bg-amber-500 px-5 py-2 text-white"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Back Button */}
      <div className="mx-auto max-w-6xl px-4 pt-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 shadow transition hover:bg-amber-100"
        >
          <ArrowLeft size={20} />
          Back
        </button>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {/* Hero Section */}
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="h-full max-h-[500px] w-full rounded-2xl object-cover shadow-lg"
            />
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-4 flex flex-wrap gap-3">
              <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                <Utensils size={18} className="text-amber-600" />
                {recipe.strCategory}
              </span>

              <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                <MapPin size={18} className="text-amber-600" />
                {recipe.strArea}
              </span>
            </div>

            <h1 className="text-4xl font-bold text-gray-800 md:text-5xl">
              {recipe.strMeal}
            </h1>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              A delicious {recipe.strCategory?.toLowerCase()} recipe from{" "}
              {recipe.strArea}.
            </p>
          </div>
        </div>

        {/* Ingredients */}
        <section className="mt-12">
          <div className="mb-6 flex items-center gap-3">
            <ListChecks size={28} className="text-amber-600" />

            <h2 className="text-3xl font-bold text-gray-800">
              Ingredients
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {getIngredients().map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm"
              >
                <span className="font-medium text-gray-800">
                  {item.ingredient}
                </span>

                <span className="text-sm text-amber-700">
                  {item.measure}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Instructions */}
        <section className="mt-12 pb-16">
          <h2 className="mb-6 text-3xl font-bold text-gray-800">
            Instructions
          </h2>

          <div className="rounded-2xl bg-white p-6 shadow-md md:p-8">
            <p className="whitespace-pre-line text-lg leading-8 text-gray-700">
              {recipe.strInstructions}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default RecipeDetails;