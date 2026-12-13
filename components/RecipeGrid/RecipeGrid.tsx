import { RecipeCard } from "@/components/RecipeCard/RecipeCard";
import type { MealSummary } from "@/lib/mealdb/types";

// The first row of the grid is visible right away (4 cards on wide screens), so those photos load first.
const FIRST_ROW_CARDS = 4;

export const RecipeGrid = ({ meals }: { meals: readonly MealSummary[] }) => (
  <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    {meals.map((meal, index) => (
      <li key={meal.id} className="flex">
        <RecipeCard meal={meal} isFirstRow={index < FIRST_ROW_CARDS} />
      </li>
    ))}
  </ul>
);
