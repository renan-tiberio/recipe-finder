export const RecipeDetailsSkeleton = () => (
  <div role="status" aria-label="Loading recipe" className="grid animate-pulse gap-6 md:grid-cols-2">
    <div className="aspect-square rounded-xl bg-stone-200" />
    <div className="flex flex-col gap-4">
      <div className="h-10 w-3/4 rounded bg-stone-200" />
      <div className="h-5 w-1/3 rounded bg-stone-200" />
      <div className="h-10 w-40 rounded-full bg-stone-200" />
    </div>
  </div>
);
