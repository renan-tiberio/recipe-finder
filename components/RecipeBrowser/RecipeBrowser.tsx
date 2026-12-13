"use client";

import { useEffect, useState } from "react";
import { CategoryFilter } from "@/components/CategoryFilter/CategoryFilter";
import { RecipeResults, type ResultsStatus } from "@/components/RecipeResults/RecipeResults";
import { SearchBar } from "@/components/SearchBar/SearchBar";
import { listCategories, mealsByCategory, searchMeals } from "@/lib/mealdb/api";
import type { MealSummary } from "@/lib/mealdb/types";

// TheMealDB cannot search inside a category: a typed query is searched and then
// narrowed to the category here; a category alone uses the category endpoint.
const loadMeals = async ({ query, category }: { query: string; category: string }) => {
  if (!query && category) return mealsByCategory({ category });
  const meals = await searchMeals({ query });
  if (!category) return meals;
  return meals.filter((meal) => meal.category === category);
};

export const RecipeBrowser = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [meals, setMeals] = useState<MealSummary[]>([]);
  const [status, setStatus] = useState<ResultsStatus>("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    listCategories()
      .then(setCategories)
      .catch((error: unknown) => console.error("Could not load categories", error));
  }, []);

  useEffect(() => {
    // Ignores an answer that arrives after the user already changed the search.
    let isCurrent = true;
    loadMeals({ query, category })
      .then((found) => {
        if (!isCurrent) return;
        setMeals(found);
        setStatus("success");
      })
      .catch((error: unknown) => {
        if (!isCurrent) return;
        console.error("Could not load recipes", error);
        setStatus("error");
      });
    return () => {
      isCurrent = false;
    };
  }, [query, category, attempt]);

  const handleSearch = ({ query: newQuery }: { query: string }) => {
    setStatus("loading");
    setQuery(newQuery);
  };

  const handleSelectCategory = ({ category: newCategory }: { category: string }) => {
    setStatus("loading");
    setCategory(newCategory);
  };

  const handleRetry = () => {
    setStatus("loading");
    setAttempt((count) => count + 1);
  };

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
        <SearchBar onSearch={handleSearch} />
        <CategoryFilter categories={categories} selected={category} onSelect={handleSelectCategory} />
      </div>

      <RecipeResults status={status} meals={meals} query={query} category={category} onRetry={handleRetry} />
    </section>
  );
};
