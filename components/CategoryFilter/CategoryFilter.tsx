"use client";

import { tv } from "tailwind-variants";

const ALL_CATEGORIES = "";

const chip = tv({
  base: "rounded-full border px-3 py-1 text-sm font-medium transition-colors",
  variants: {
    selected: {
      true: "border-orange-600 bg-orange-600 text-white",
      false: "border-stone-300 bg-white text-stone-700 hover:border-orange-500 hover:text-orange-700",
    },
  },
});

export const CategoryFilter = ({
  categories,
  selected,
  onSelect,
}: {
  categories: readonly string[];
  selected: string;
  onSelect: (params: { category: string }) => void;
}) => (
  <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
    {[ALL_CATEGORIES, ...categories].map((category) => (
      <button
        key={category || "all"}
        type="button"
        onClick={() => onSelect({ category })}
        aria-pressed={selected === category}
        className={chip({ selected: selected === category })}
      >
        {category || "All"}
      </button>
    ))}
  </div>
);
