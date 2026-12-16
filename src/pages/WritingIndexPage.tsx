import { type JSX, useState } from "react";
import { writingCategories } from "../content/writing";
import type { WritingCategory } from "../content/types";
import { ThreeColFrame } from "../components/layout/ThreeColFrame";
import { WritingFeedCard } from "../components/writing/WritingFeedCard";
import { MobileWritingFiltersDialog, WritingIndexFilters } from "../components/writing/WritingFilters";
import { WritingSearchControls } from "../components/writing/WritingSearchControls";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { type WritingFilterValue, useWritingFilters } from "../hooks/useWritingFilters";

// Title, intro and post counts. On phones this goes above the search box.
function WritingSectionIntro({
  currentCategory,
  counts,
}: {
  currentCategory: WritingFilterValue;
  counts: Record<WritingCategory, number>;
}): JSX.Element {
  return (
    <div className="space-y-8">
      <div>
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
              <span className="text-subtle">{counts[category]}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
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
  const filterProps = {
    currentCategory,
    onCategoryChange: setCurrentCategory,
    onTopicToggle: toggleTopic,
    topicOptions,
  };

  // The filters are in the right sidebar on wide screens, and behind a "Filters" button on phones.
  return (
    <ThreeColFrame
      contentClassName="max-w-4xl"
      left={<WritingSectionIntro currentCategory={currentCategory} counts={categoryCounts} />}
      right={<WritingIndexFilters {...filterProps} />}
      leftOnPhones="above"
    >
      <section>
        <WritingSearchControls
          hasActiveFilters={hasActiveFilters}
          onChange={setSearchInput}
          onClearAll={clearAll}
          value={searchInput}
        />
        <button
          type="button"
          onClick={() => setIsMobileFiltersOpen(true)}
          aria-haspopup="dialog"
          className="mt-6 block rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-primary dark:border-neutral-700 lg:hidden"
        >
          Filters
        </button>
      </section>

      {isMobileFiltersOpen ? (
        <MobileWritingFiltersDialog {...filterProps} onClose={() => setIsMobileFiltersOpen(false)} />
      ) : null}

      {featuredPosts.length > 0 ? (
        <section className="mt-10">
          <div className="mb-5 flex items-end justify-between">
            <h2 className="text-lg font-semibold">Featured</h2>
            <p className="text-xs uppercase tracking-[0.16em] text-subtle">Pinned at the top</p>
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
