export type MealSummary = {
  id: string;
  name: string;
  thumbnail: string;
  category?: string;
  area?: string;
};

export type Ingredient = {
  name: string;
  measure: string;
};

export type MealDetails = MealSummary & {
  instructions: string[];
  ingredients: Ingredient[];
  tags: string[];
  youtube?: string;
};

export type RawMeal = Record<string, string | null | undefined>;
