import { type JSX, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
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
}): JSX.Element | null {
  if (options.length === 0) {
    return null;
  }

  return (
    <div className="mt-10 border-t border-line pt-6">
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

type WritingIndexFiltersProps = {
  currentCategory: WritingFilterValue;
  onCategoryChange: (value: WritingFilterValue) => void;
  onTopicToggle: (topic: string) => void;
  topicOptions: WritingTopicOption[];
};

// "Clear all" sits next to the search box, so it isn't repeated here.
export function WritingIndexFilters({
  currentCategory,
  onCategoryChange,
  onTopicToggle,
  topicOptions,
}: WritingIndexFiltersProps): JSX.Element {
  return (
    <div>
      <WritingFilterControls value={currentCategory} onChange={onCategoryChange} />
      <WritingTopicControls options={topicOptions} onToggle={onTopicToggle} />
    </div>
  );
}

export function MobileWritingFiltersDialog({
  onClose,
  ...filterProps
}: WritingIndexFiltersProps & { onClose: () => void }): JSX.Element {
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    // From 1024px wide the filters are in the sidebar, so the panel isn't needed.
    const wideScreen = window.matchMedia("(min-width: 1024px)");
    const handleWidthChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);
    wideScreen.addEventListener("change", handleWidthChange);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      wideScreen.removeEventListener("change", handleWidthChange);
    };
  }, [onClose]);

  // While the panel is open, keyboard focus moves into it and can't reach the page behind
  // (`inert`), and the page behind doesn't scroll. On close, focus goes back to the button
  // that opened the panel.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const background = [...document.body.children].filter(
      (element): element is HTMLElement => element instanceof HTMLElement && element !== dialog && !element.inert,
    );
    const previousOverflow = document.body.style.overflow;

    background.forEach((element) => {
      element.inert = true;
    });
    document.body.style.overflow = "hidden";
    dialog.focus();

    return () => {
      background.forEach((element) => {
        element.inert = false;
      });
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, []);

  // Rendered at the end of <body>, outside the page, so the page can be made inert.
  return createPortal(
    <div
      ref={dialogRef}
      tabIndex={-1}
      className="fixed inset-0 z-50 outline-none lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="writing-filters-title"
    >
      {/* Tapping outside the panel closes it. Keyboard users have Escape and the Close button. */}
      <div aria-hidden="true" className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute inset-x-4 top-6 max-h-[calc(100vh-3rem)] overflow-y-auto overscroll-contain rounded-3xl border border-line bg-white p-6 shadow-2xl dark:bg-black">
        <div className="mb-6 flex items-center justify-between">
          <h2 id="writing-filters-title" className="text-lg font-semibold text-primary">
            Filters
          </h2>
          <button type="button" onClick={onClose} className="text-sm text-muted hover:text-primary">
            Close
          </button>
        </div>
        <WritingIndexFilters {...filterProps} />
      </div>
    </div>,
    document.body,
  );
}
