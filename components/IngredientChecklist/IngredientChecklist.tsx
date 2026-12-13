"use client";

import { useState } from "react";
import { tv } from "tailwind-variants";
import type { Ingredient } from "@/lib/mealdb/types";

const ingredientLabel = tv({
  base: "flex cursor-pointer items-start gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-orange-50",
  variants: {
    checked: {
      true: "text-stone-400 line-through",
      false: "text-stone-800",
    },
  },
});

export const IngredientChecklist = ({ ingredients }: { ingredients: readonly Ingredient[] }) => {
  const [checked, setChecked] = useState<ReadonlySet<number>>(new Set());

  const toggle = ({ index }: { index: number }) =>
    setChecked((current) => {
      const next = new Set(current);
      if (current.has(index)) {
        next.delete(index);
        return next;
      }
      next.add(index);
      return next;
    });

  const isReady = checked.size === ingredients.length;

  return (
    <section aria-labelledby="ingredients-heading" className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="ingredients-heading" className="text-xl font-semibold text-stone-900">
          Ingredients
        </h2>
        <p role="status" className="text-sm font-medium text-orange-700">
          {isReady ? "Everything ready, start cooking!" : `${checked.size} of ${ingredients.length} ready`}
        </p>
      </div>
      <p className="mt-1 text-sm text-stone-500">Tick what you already have in the kitchen.</p>

      <ul className="mt-3 flex flex-col">
        {ingredients.map((ingredient, index) => (
          <li key={`${ingredient.name}-${index}`}>
            <label className={ingredientLabel({ checked: checked.has(index) })}>
              <input
                type="checkbox"
                checked={checked.has(index)}
                onChange={() => toggle({ index })}
                className="mt-1 size-4 accent-orange-600"
              />
              <span>
                <span className="font-medium">{ingredient.name}</span>
                {ingredient.measure && <span className="text-stone-500"> · {ingredient.measure}</span>}
              </span>
            </label>
          </li>
        ))}
      </ul>

      {checked.size > 0 && (
        <button
          type="button"
          onClick={() => setChecked(new Set())}
          className="mt-3 text-sm font-medium text-stone-600 underline hover:text-stone-900"
        >
          Reset checklist
        </button>
      )}
    </section>
  );
};
