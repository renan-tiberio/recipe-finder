import { Suspense } from "react";
import { RecipeDetails } from "@/components/RecipeDetails/RecipeDetails";
import { RecipeDetailsSkeleton } from "@/components/RecipeDetailsSkeleton/RecipeDetailsSkeleton";

const RecipePage = ({ params }: PageProps<"/recipe/[id]">) => (
  <Suspense fallback={<RecipeDetailsSkeleton />}>
    <RecipeDetails params={params} />
  </Suspense>
);

export default RecipePage;
