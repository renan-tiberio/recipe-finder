import { RecipeGrid } from "@/components/RecipeGrid/RecipeGrid";
import type { MealSummary } from "@/lib/mealdb/types";

export type ResultsStatus = "loading" | "error" | "success";

const SKELETON_CARDS = 8;

const describe = ({ query, category, count }: { query: string; category: string; count: number }) => {
  const recipes = count === 1 ? "recipe" : "recipes";
  if (query && category) return `${count} ${recipes} for “${query}” in ${category}`;
  if (query) return `${count} ${recipes} for “${query}”`;
  if (category) return `${count} ${recipes} in ${category}`;
  return `${count} recipes to start with`;
};

export const RecipeResults = ({
  status,
  meals,
  query,
  category,
  onRetry,
}: {
  status: ResultsStatus;
  meals: MealSummary[];
  query: string;
  category: string;
  onRetry: () => void;
}) => {
  if (status === "loading") {
    return (
      <div role="status" aria-label="Loading recipes">
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: SKELETON_CARDS }, (_, index) => (
            <li key={index} className="aspect-[4/5] animate-pulse rounded-xl bg-stone-200" />
          ))}
        </ul>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-800">
        <p className="font-semibold">Could not load recipes.</p>
        <p className="mt-1 text-sm">Check your connection and try again.</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
        >
          Try again
        </button>
      </div>
    );
  }

  if (meals.length === 0) {
    return (
      <p role="status" className="rounded-xl border border-stone-200 bg-white p-6 text-stone-700">
        No recipes found. Try another name or pick a different category.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <p role="status" className="text-sm text-stone-600">
        {describe({ query, category, count: meals.length })}
      </p>
      <RecipeGrid meals={meals} />
    </div>
  );
};
