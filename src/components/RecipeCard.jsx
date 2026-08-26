import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/recipe/${recipe.idMeal}`);// basically link of the recipe
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <div className="overflow-hidden">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-700">
            {recipe.strCategory}// gets from api
          </span>

          <span className="text-sm text-gray-500">
            {recipe.strArea} // gets from api
          </span>
        </div>

        <h3 className="text-xl font-bold text-gray-800">
          {recipe.strMeal}// gets from api
        </h3>

        <div className="mt-4 flex items-center gap-2 font-medium text-amber-600">
          View Recipe
          <ArrowRight
            size={18}
            className="transition group-hover:translate-x-1"
          />
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;