"use client";

import Link from "next/link";
import { useState } from "react";
import { RecipeGrid } from "@/components/RecipeGrid/RecipeGrid";
import { useFavorites } from "@/context/FavoritesContext";

export const FavoritesList = () => {
  const { favorites, isLoaded, clearFavorites } = useFavorites();
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);

  if (!isLoaded) {
    return <p role="status" className="text-stone-600">Loading your favourites...</p>;
  }

  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed border-stone-300 bg-white p-8">
        <p className="text-lg font-semibold text-stone-900">No favourites yet.</p>
        <p className="text-stone-600">Tap “Save” on any recipe and it will show up here, even after you close the browser.</p>
        <Link href="/" className="rounded-lg bg-orange-600 px-5 py-2.5 font-semibold text-white hover:bg-orange-700">
          Find recipes
        </Link>
      </div>
    );
  }

  const handleConfirmClear = () => {
    clearFavorites();
    setIsConfirmingClear(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm text-stone-600">
          {favorites.length} saved {favorites.length === 1 ? "recipe" : "recipes"}
        </p>

        {isConfirmingClear ? (
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-stone-700">Remove all?</span>
            <button
              type="button"
              onClick={handleConfirmClear}
              className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
            >
              Yes, remove
            </button>
            <button
              type="button"
              onClick={() => setIsConfirmingClear(false)}
              className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsConfirmingClear(true)}
            className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:border-red-400 hover:text-red-700"
          >
            Clear all
          </button>
        )}
      </div>
      <RecipeGrid meals={favorites} />
    </div>
  );
};
