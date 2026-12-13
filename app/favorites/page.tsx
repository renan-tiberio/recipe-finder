import type { Metadata } from "next";
import { FavoritesList } from "@/components/FavoritesList/FavoritesList";

export const metadata: Metadata = {
  title: "Favourites",
  description: "The recipes you saved on Recipe Finder.",
};

const FavoritesPage = () => (
  <div className="flex flex-col gap-6">
    <div>
      <h1 className="text-3xl font-bold text-stone-900">Your favourites</h1>
      <p className="mt-1 text-stone-600">Recipes you saved, kept in this browser.</p>
    </div>
    <FavoritesList />
  </div>
);

export default FavoritesPage;
