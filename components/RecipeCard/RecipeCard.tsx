import Image from "next/image";
import Link from "next/link";
import { FavoriteButton } from "@/components/FavoriteButton/FavoriteButton";
import type { MealSummary } from "@/lib/mealdb/types";

export const RecipeCard = ({ meal, isFirstRow = false }: { meal: MealSummary; isFirstRow?: boolean }) => (
  <article className="flex w-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-md">
    <Link href={`/recipe/${meal.id}`} className="group">
      <div className="relative aspect-square overflow-hidden bg-stone-100">
        <Image
          src={meal.thumbnail}
          alt={meal.name}
          fill
          loading={isFirstRow ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform group-hover:scale-105"
        />
      </div>
      <h3 className="px-4 pt-3 text-lg font-semibold text-stone-900 group-hover:text-orange-700">{meal.name}</h3>
    </Link>
    <div className="mt-auto flex items-center justify-between gap-2 px-4 pt-2 pb-4">
      <p className="text-sm text-stone-500">{[meal.category, meal.area].filter(Boolean).join(" · ")}</p>
      <FavoriteButton meal={meal} />
    </div>
  </article>
);
