"use client";

import { useState, type SubmitEvent } from "react";

export const SearchBar = ({ onSearch }: { onSearch: (params: { query: string }) => void }) => {
  const [draft, setDraft] = useState("");

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch({ query: draft.trim() });
  };

  const handleClear = () => {
    setDraft("");
    onSearch({ query: "" });
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="flex w-full flex-col gap-2 sm:flex-row">
      <label htmlFor="recipe-search" className="sr-only">
        Search recipes by name
      </label>
      <input
        id="recipe-search"
        type="search"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Search recipes, e.g. chicken, pasta, cake"
        className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-stone-900 placeholder:text-stone-400 focus:border-orange-500 focus:outline-2 focus:outline-orange-200"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 rounded-lg bg-orange-600 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-orange-700 sm:flex-none"
        >
          Search
        </button>
        {draft && (
          <button
            type="button"
            onClick={handleClear}
            className="rounded-lg border border-stone-300 bg-white px-4 py-2.5 font-medium text-stone-700 hover:bg-stone-100"
          >
            Clear
          </button>
        )}
      </div>
    </form>
  );
};
