import { useState } from "react";
import Navbar from "../components/Navbar";
import RecipeCard from "../components/RecipeCard";
import Footer from "../components/Footer";

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchRecipe = async (searchTerm) => {
    try {
      setLoading(true);

      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`// main api url whatever we serach adds to end of it and the req goes accordingly
      );

      const data = await response.json();

      setRecipes(data.meals || []);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-amber-50">
      <Navbar onSearch={searchRecipe} />

      <main className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="mb-8 text-3xl font-bold text-gray-800">
          Find Your Favorite Recipe 🍽️
        </h2>

        {loading && (
          <p className="text-lg text-gray-600">
            Searching for delicious recipes... 🍳
          </p>
        )}

        {!loading && recipes.length === 0 && (
          <p className="text-gray-500">
            Search for something delicious!
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      </main>
       <Footer />
    </div>
  );
};

export default Home;