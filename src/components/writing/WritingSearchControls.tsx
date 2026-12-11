import type { JSX } from "react";

export function WritingSearchControls({
  hasActiveFilters,
  onChange,
  onClearAll,
  value,
}: {
  hasActiveFilters: boolean;
  onChange: (value: string) => void;
  onClearAll: () => void;
  value: string;
}): JSX.Element {
  return (
    <div className="lg:mt-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex-1">
          <label htmlFor="writing-search" className="sr-only">
            Search
          </label>
          <input
            id="writing-search"
            type="search"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Search all writing"
            className="w-full rounded-2xl border border-neutral-300 bg-transparent px-5 py-4 text-base text-primary outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-500 dark:border-neutral-700 dark:focus:border-neutral-500"
          />
        </div>
        <button
          type="button"
          onClick={onClearAll}
          className={`shrink-0 text-sm ${hasActiveFilters ? "text-primary hover:underline underline-offset-4" : "text-neutral-400"}`}
          disabled={!hasActiveFilters}
        >
          Clear all
        </button>
      </div>
    </div>
  );
}
