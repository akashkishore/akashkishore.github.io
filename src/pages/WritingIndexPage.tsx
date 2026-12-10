import { type JSX, useState } from "react";
import { writingCategories } from "../content/writing";
import type { WritingCategory } from "../content/types";
import { ThreeColFrame } from "../components/layout/ThreeColFrame";
import { WritingFeedCard } from "../components/writing/WritingFeedCard";
import { MobileWritingFiltersDialog, WritingIndexFilters } from "../components/writing/WritingFilters";
import { WritingSearchControls } from "../components/writing/WritingSearchControls";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { type WritingFilterValue, type WritingTopicOption, useWritingFilters } from "../hooks/useWritingFilters";

function WritingSectionIntro({
  currentCategory,
  counts,
  className,
}: {
  currentCategory: WritingFilterValue;
  counts: Record<WritingCategory, number>;
  className?: string;
}): JSX.Element {
  return (
    <aside className={className ?? "layout-rail layout-rail--left layout-rail--fit layout-rail--spacious"}>
      <div className="space-y-8">
        <div>
          {/* <p className="eyebrow-label">Writing</p> */}
          <h1 className="mt-3 text-5xl font-semibold tracking-tight text-pop-accent">Writing.</h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            I love to yap. Figured it's worth documenting while I'm at it. 
          </p>
        </div>
        <div>
          <h2 className="eyebrow-label">Categories</h2>
          <ul className="meta-list mt-4">
            {writingCategories.map((category) => (
              <li key={category} className="flex items-center justify-between py-3">
                <span className={currentCategory === category ? "font-semibold text-primary" : "text-muted"}>
                  {category}
                </span>
                <span className="text-neutral-400">{counts[category]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

function WritingIndexRightRail(props: {
  currentCategory: WritingFilterValue;
  hasActiveFilters: boolean;
  onCategoryChange: (value: WritingFilterValue) => void;
  onClearAll: () => void;
  onTopicToggle: (topic: string) => void;
  topicOptions: WritingTopicOption[];
}): JSX.Element {
  return (
    <aside className="layout-rail layout-rail--right layout-rail--fit layout-rail--spacious">
      <WritingIndexFilters {...props} />
    </aside>
  );
}

export function WritingIndexPage(): JSX.Element {
  useDocumentTitle("Writing");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const {
    categoryCounts,
    clearAll,
    currentCategory,
    feedPosts,
    featuredPosts,
    hasActiveFilters,
    searchInput,
    setCurrentCategory,
    setSearchInput,
    topicOptions,
    toggleTopic,
    visibleCount,
  } = useWritingFilters();

  return (
    <ThreeColFrame
      contentClassName="max-w-4xl"
      leftSlot={<WritingSectionIntro currentCategory={currentCategory} counts={categoryCounts} />}
      rightSlot={(
        <WritingIndexRightRail
          currentCategory={currentCategory}
          hasActiveFilters={hasActiveFilters}
          onCategoryChange={setCurrentCategory}
          onClearAll={clearAll}
          onTopicToggle={toggleTopic}
          topicOptions={topicOptions}
        />
      )}
      columnBreakpoint="lg"
    >
      <section className="pt-6 lg:pt-8">
        <div className="lg:hidden">
          <WritingSectionIntro
            currentCategory={currentCategory}
            counts={categoryCounts}
            className="mb-[4.5rem] border-b border-neutral-200 pb-8 dark:border-neutral-800"
          />
        </div>
        <WritingSearchControls
          hasActiveFilters={hasActiveFilters}
          onChange={setSearchInput}
          onClearAll={clearAll}
          value={searchInput}
        />
        <div className="mt-6 flex items-center justify-between lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileFiltersOpen(true)}
            className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-primary dark:border-neutral-700"
          >
            Filters
          </button>
          <p className="text-sm text-muted">{visibleCount} visible</p>
        </div>
      </section>

      {isMobileFiltersOpen ? (
        <MobileWritingFiltersDialog
          currentCategory={currentCategory}
          hasActiveFilters={hasActiveFilters}
          onCategoryChange={setCurrentCategory}
          onClearAll={clearAll}
          onClose={() => setIsMobileFiltersOpen(false)}
          onTopicToggle={toggleTopic}
          topicOptions={topicOptions}
        />
      ) : null}

      {featuredPosts.length > 0 ? (
        <section className="mt-10">
          <div className="mb-5 flex items-end justify-between">
            <h2 className="text-lg font-semibold">Featured</h2>
            <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">Pinned at the top</p>
          </div>
          <div className="space-y-5" data-testid="featured-posts">
            {featuredPosts.map((post) => (
              <WritingFeedCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-12">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">All posts</h2>
          <p className="text-sm text-muted">{visibleCount} visible</p>
        </div>
        <div className="space-y-5" data-testid="writing-feed">
          {feedPosts.map((post) => (
            <WritingFeedCard key={post.slug} post={post} />
          ))}
          {feedPosts.length === 0 ? (
            <p className="text-sm text-muted">No posts match the current filters.</p>
          ) : null}
        </div>
      </section>
    </ThreeColFrame>
  );
}
