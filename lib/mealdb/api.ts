import type { Ingredient, MealDetails, MealSummary, RawMeal } from "./types";

const API_BASE_URL = "https://www.themealdb.com/api/json/v1/1";

// TheMealDB stores ingredients in 20 numbered fields: strIngredient1 ... strIngredient20.
const MAX_INGREDIENTS = 20;

// TheMealDB answers { meals: [...] } when it finds recipes, { meals: null } when it
// finds none, and { meals: "Invalid ID" } when the recipe id has letters in it.
type MealsResponse = { meals: RawMeal[] | null | string };
type CategoriesResponse = { categories: { strCategory: string }[] | null };

// Matches lines like "STEP 1" or "1." that some recipes put between the steps.
const STEP_NUMBER_LINE = /^(step\s*)?\d+[.:)]?$/i;

// ---------- Request ----------

const fetchFromApi = async <T>({ path }: { path: string }): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}/${path}`);
  if (!response.ok) {
    throw new Error(`TheMealDB answered ${response.status} for ${path}`);
  }
  return response.json();
};

// ---------- Helpers ----------

// The API mixes null, empty strings and values with extra spaces.
// cleanText always returns a trimmed string ("" when there is nothing).
const cleanText = ({ value }: { value: string | null | undefined }) => (value ?? "").trim();

// Same as cleanText, but returns undefined instead of "" for optional fields.
const optionalText = ({ value }: { value: string | null | undefined }) => cleanText({ value }) || undefined;

// Returns the list of meals, or an empty list when the API found nothing or answered "Invalid ID".
const getMealList = ({ response }: { response: MealsResponse }): RawMeal[] => {
  if (!Array.isArray(response.meals)) return [];
  return response.meals.filter(
    (meal) => cleanText({ value: meal.idMeal }) !== "" && cleanText({ value: meal.strMeal }) !== "",
  );
};

// ---------- Converting API data into our types ----------

const toSummary = ({ meal }: { meal: RawMeal }): MealSummary => ({
  id: cleanText({ value: meal.idMeal }),
  name: cleanText({ value: meal.strMeal }),
  thumbnail: cleanText({ value: meal.strMealThumb }),
  category: optionalText({ value: meal.strCategory }),
  area: optionalText({ value: meal.strArea }),
});

// [1, 2, 3, ..., 20]
const INGREDIENT_NUMBERS = Array.from({ length: MAX_INGREDIENTS }, (_, index) => index + 1);

// Unused ingredient fields come empty, so they are dropped.
const toIngredients = ({ meal }: { meal: RawMeal }): Ingredient[] =>
  INGREDIENT_NUMBERS.map((number) => ({
    name: cleanText({ value: meal[`strIngredient${number}`] }),
    measure: cleanText({ value: meal[`strMeasure${number}`] }),
  })).filter((ingredient) => ingredient.name !== "");

// The instructions come as one text with a line break between steps.
const toInstructions = ({ meal }: { meal: RawMeal }): string[] =>
  cleanText({ value: meal.strInstructions })
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "" && !STEP_NUMBER_LINE.test(line));

// The tags come as one text separated by commas, e.g. "Meat,Casserole".
const toTags = ({ meal }: { meal: RawMeal }): string[] =>
  cleanText({ value: meal.strTags })
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag !== "");

const toDetails = ({ meal }: { meal: RawMeal }): MealDetails => ({
  ...toSummary({ meal }),
  instructions: toInstructions({ meal }),
  ingredients: toIngredients({ meal }),
  tags: toTags({ meal }),
  youtube: optionalText({ value: meal.strYoutube }),
});

// ---------- Functions used by the pages ----------

export const searchMeals = async ({ query }: { query: string }): Promise<MealSummary[]> => {
  const response = await fetchFromApi<MealsResponse>({ path: `search.php?s=${encodeURIComponent(query)}` });
  return getMealList({ response }).map((meal) => toSummary({ meal }));
};

// filter.php only returns id, name and photo, so the category we asked for is added to each meal.
export const mealsByCategory = async ({ category }: { category: string }): Promise<MealSummary[]> => {
  const response = await fetchFromApi<MealsResponse>({ path: `filter.php?c=${encodeURIComponent(category)}` });
  return getMealList({ response }).map((meal) => ({ ...toSummary({ meal }), category }));
};

export const listCategories = async (): Promise<string[]> => {
  const response = await fetchFromApi<CategoriesResponse>({ path: "categories.php" });
  if (!response.categories) return [];
  return response.categories.map((category) => category.strCategory);
};

export const lookupMeal = async ({ id }: { id: string }): Promise<MealDetails | null> => {
  const response = await fetchFromApi<MealsResponse>({ path: `lookup.php?i=${encodeURIComponent(id)}` });
  const [meal] = getMealList({ response });
  if (!meal) return null;
  return toDetails({ meal });
};
