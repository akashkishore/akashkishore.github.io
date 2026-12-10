import { type JSX, useEffect } from "react";
import { writingCategories } from "../../content/writing";
import type { WritingFilterValue, WritingTopicOption } from "../../hooks/useWritingFilters";

function WritingFilterControls({
  value,
  onChange,
}: {
  value: WritingFilterValue;
  onChange: (value: WritingFilterValue) => void;
}): JSX.Element {
  return (
    <div>
      <h2 className="eyebrow-label">Browse</h2>
      <div className="mt-4 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => onChange("All")}
          className={`text-left text-sm ${value === "All" ? "font-semibold text-primary" : "text-muted hover:text-primary"}`}
        >
          All posts
        </button>
        {writingCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            className={`text-left text-sm ${value === category ? "font-semibold text-primary" : "text-muted hover:text-primary"}`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

function WritingTopicControls({
  options,
  onToggle,
}: {
  onToggle: (topic: string) => void;
  options: WritingTopicOption[];
}): JSX.Element {
  if (options.length === 0) {
    return <></>;
  }

  return (
    <div className="mt-10 border-t border-neutral-200 pt-6 dark:border-neutral-800">
      <h2 className="eyebrow-label">Browse by topic</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option.tag}
            type="button"
            onClick={() => onToggle(option.tag)}
            aria-pressed={option.selected}
            className={`pill-tag text-xs transition-colors ${
              option.selected
                ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
                : "text-muted hover:border-neutral-400 hover:text-primary dark:hover:border-neutral-600"
            }`}
          >
            {option.tag} · {option.count}
          </button>
        ))}
      </div>
    </div>
  );
}

export function WritingIndexFilters({
  currentCategory,
  hasActiveFilters,
  onCategoryChange,
  onClearAll,
  onTopicToggle,
  topicOptions,
}: {
  currentCategory: WritingFilterValue;
  hasActiveFilters: boolean;
  onCategoryChange: (value: WritingFilterValue) => void;
  onClearAll: () => void;
  onTopicToggle: (topic: string) => void;
  topicOptions: WritingTopicOption[];
}): JSX.Element {
  return (
    <div>
      <WritingFilterControls value={currentCategory} onChange={onCategoryChange} />
      <WritingTopicControls options={topicOptions} onToggle={onTopicToggle} />
      <div className="mt-10 border-t border-neutral-200 pt-6 dark:border-neutral-800">
        <button
          type="button"
          onClick={onClearAll}
          className={`text-sm ${hasActiveFilters ? "text-primary hover:underline underline-offset-4" : "text-neutral-400"}`}
          disabled={!hasActiveFilters}
        >
          Clear all filters
        </button>
      </div>
    </div>
  );
}

export function MobileWritingFiltersDialog({
  currentCategory,
  hasActiveFilters,
  onCategoryChange,
  onClearAll,
  onClose,
  onTopicToggle,
  topicOptions,
}: {
  currentCategory: WritingFilterValue;
  hasActiveFilters: boolean;
  onCategoryChange: (value: WritingFilterValue) => void;
  onClearAll: () => void;
  onClose: () => void;
  onTopicToggle: (topic: string) => void;
  topicOptions: WritingTopicOption[];
}): JSX.Element {
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filter posts">
      <button
        type="button"
        aria-label="Close filters"
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      <div className="absolute inset-x-4 top-6 max-h-[calc(100vh-3rem)] overflow-y-auto rounded-3xl border border-neutral-200 bg-white p-6 shadow-2xl dark:border-neutral-800 dark:bg-black">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-primary">Filters</h2>
          <button type="button" onClick={onClose} className="text-sm text-muted hover:text-primary">
            Close
          </button>
        </div>
        <WritingIndexFilters
          currentCategory={currentCategory}
          hasActiveFilters={hasActiveFilters}
          onCategoryChange={onCategoryChange}
          onClearAll={onClearAll}
          onTopicToggle={onTopicToggle}
          topicOptions={topicOptions}
        />
      </div>
    </div>
  );
}
