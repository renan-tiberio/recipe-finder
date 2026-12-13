import { RecipeBrowser } from "@/components/RecipeBrowser/RecipeBrowser";

const HomePage = () => (
  <div className="flex flex-col gap-6">
    <div>
      <h1 className="text-3xl font-bold text-stone-900 sm:text-4xl">What should we cook today?</h1>
      <p className="mt-2 max-w-2xl text-stone-600">
        Search hundreds of recipes by name or browse by category. Open one to see the ingredients and steps, and save the ones you love.
      </p>
    </div>
    <RecipeBrowser />
  </div>
);

export default HomePage;
