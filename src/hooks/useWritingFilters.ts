import { useEffect, useState } from "react";
import { useLocation, useNavigationType, useSearchParams } from "react-router-dom";
import { isWritingCategory, writingCategories } from "../content/writing/categories";
import { writingPosts } from "../content/writing";
import type { WritingCategory, WritingPost } from "../content/types";
import { useDebouncedValue } from "./useDebouncedValue";

export type WritingFilterValue = "All" | WritingCategory;

export type WritingTopicOption = {
  count: number;
  selected: boolean;
  tag: string;
};

type WritingFilters = {
  category: WritingFilterValue;
  query: string;
  topics: string[];
};

// How long the search box waits after the last keystroke before filtering.
const searchDelayMs = 250;

// The filters live in the address (e.g. #/writing?category=Papers&topic=ml&q=attention),
// so a filtered list can be bookmarked or shared. The address is the only source of truth.
function readFilters(params: URLSearchParams): WritingFilters {
  const category = params.get("category");
  return {
    category: isWritingCategory(category) ? category : "All",
    query: params.get("q")?.trim() ?? "",
    topics: [...new Set(params.getAll("topic").filter(Boolean))],
  };
}

function toSearchParams({ category, query, topics }: WritingFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (category !== "All") {
    params.set("category", category);
  }
  if (query) {
    params.set("q", query);
  }
  for (const topic of topics) {
    params.append("topic", topic);
  }
  return params;
}

function countPostsByCategory(): Record<WritingCategory, number> {
  const counts = Object.fromEntries(writingCategories.map((category) => [category, 0])) as Record<WritingCategory, number>;
  for (const post of writingPosts) {
    counts[post.category] += 1;
  }
  return counts;
}

// Topics of the posts that pass the category and search filters, most common first.
// Selected topics always stay listed (with a count of 0 if nothing matches), so they can be unselected.
function listTopicOptions(posts: WritingPost[], selectedTopics: string[]): WritingTopicOption[] {
  const counts = new Map<string, number>(selectedTopics.map((topic) => [topic, 0]));
  for (const post of posts) {
    for (const tag of post.tags ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .map(([tag, count]) => ({ count, selected: selectedTopics.includes(tag), tag }))
    .sort((a, b) => {
      if (a.selected !== b.selected) {
        return a.selected ? -1 : 1;
      }
      return b.count - a.count || a.tag.localeCompare(b.tag);
    });
}

export function useWritingFilters(): {
  categoryCounts: Record<WritingCategory, number>;
  clearAll: () => void;
  currentCategory: WritingFilterValue;
  feedPosts: WritingPost[];
  featuredPosts: WritingPost[];
  hasActiveFilters: boolean;
  searchInput: string;
  setCurrentCategory: (value: WritingFilterValue) => void;
  setSearchInput: (value: string) => void;
  topicOptions: WritingTopicOption[];
  toggleTopic: (topic: string) => void;
  visibleCount: number;
} {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = readFilters(searchParams);
  const { category, query, topics } = filters;

  const updateFilters = (changes: Partial<WritingFilters>) => {
    // "replace" so filter changes don't fill up the browser's back button.
    setSearchParams(toSearchParams({ ...filters, ...changes }), { replace: true });
  };

  // The search box keeps its own text while you type, and copies it into the address
  // after a short pause. (Reading the box straight from the address would drop keystrokes,
  // because the router applies address changes slightly later.)
  const [searchInput, setSearchInput] = useState(query);
  const debouncedSearchInput = useDebouncedValue(searchInput, searchDelayMs);

  useEffect(() => {
    const typedQuery = debouncedSearchInput.trim();
    if (typedQuery !== query) {
      updateFilters({ query: typedQuery });
    }
    // Only runs when the typed text settles. Also running when the address changes
    // would undo a link that clears the search.
  }, [debouncedSearchInput]);

  // Filter changes made on this page "replace" the address. Anything else (a link,
  // or the back button) is a new address the search box should follow.
  const location = useLocation();
  const navigationType = useNavigationType();
  const [seenLocationKey, setSeenLocationKey] = useState(location.key);
  if (location.key !== seenLocationKey) {
    setSeenLocationKey(location.key);
    if (navigationType !== "REPLACE") {
      setSearchInput(query);
    }
  }

  const normalizedQuery = query.toLowerCase();
  const postsInCategory = category === "All" ? writingPosts : writingPosts.filter((post) => post.category === category);
  const postsMatchingSearch = normalizedQuery
    ? postsInCategory.filter((post) => post.searchText.includes(normalizedQuery))
    : postsInCategory;
  const matchingPosts = postsMatchingSearch.filter((post) => topics.every((topic) => post.tags?.includes(topic)));
  const featuredPosts = matchingPosts.filter((post) => post.featured);
  const feedPosts = matchingPosts.filter((post) => !post.featured);

  return {
    categoryCounts: countPostsByCategory(),
    clearAll: () => {
      setSearchInput("");
      setSearchParams(new URLSearchParams(), { replace: true });
    },
    currentCategory: category,
    feedPosts,
    featuredPosts,
    hasActiveFilters: category !== "All" || topics.length > 0 || searchInput.trim() !== "",
    searchInput,
    setCurrentCategory: (value) => updateFilters({ category: value }),
    setSearchInput,
    topicOptions: listTopicOptions(postsMatchingSearch, topics),
    toggleTopic: (topic) =>
      updateFilters({
        topics: topics.includes(topic) ? topics.filter((value) => value !== topic) : [...topics, topic],
      }),
    visibleCount: matchingPosts.length,
  };
}
