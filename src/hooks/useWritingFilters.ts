import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { writingCategories, writingPosts } from "../content/writing";
import type { WritingCategory, WritingPost } from "../content/types";
import { useDebouncedValue } from "./useDebouncedValue";

export type WritingFilterValue = "All" | WritingCategory;

export type WritingTopicOption = {
  count: number;
  selected: boolean;
  tag: string;
};

function normalizeWritingSearchQuery(query: string): string {
  return query.trim().toLowerCase();
}

function buildWritingSearchParams({
  category,
  query,
  topics,
}: {
  category: WritingFilterValue;
  query: string;
  topics: string[];
}): URLSearchParams {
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

export function useWritingFilters(): {
  categoryCounts: Record<WritingCategory, number>;
  clearAll: () => void;
  currentCategory: WritingFilterValue;
  feedPosts: WritingPost[];
  featuredPosts: WritingPost[];
  hasActiveFilters: boolean;
  searchInput: string;
  selectedTopics: string[];
  setCurrentCategory: (value: WritingFilterValue) => void;
  setSearchInput: (value: string) => void;
  topicOptions: WritingTopicOption[];
  toggleTopic: (topic: string) => void;
  visibleCount: number;
} {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const topicParams = [...new Set(searchParams.getAll("topic").filter(Boolean))];
  const queryParam = searchParams.get("q") ?? "";
  const currentCategory: WritingFilterValue =
    categoryParam && writingCategories.includes(categoryParam as WritingCategory)
      ? (categoryParam as WritingCategory)
      : "All";
  const [searchInput, setSearchInput] = useState(queryParam);
  const debouncedSearchInput = useDebouncedValue(searchInput, 250);
  const trimmedSearchInput = searchInput.trim();
  const normalizedQuery = normalizeWritingSearchQuery(debouncedSearchInput);

  useEffect(() => {
    setSearchInput(queryParam);
  }, [queryParam]);

  useEffect(() => {
    const nextParams = buildWritingSearchParams({
      category: currentCategory,
      query: trimmedSearchInput === "" ? "" : debouncedSearchInput.trim(),
      topics: topicParams,
    });

    if (nextParams.toString() !== searchParams.toString()) {
      setSearchParams(nextParams, { replace: true });
    }
  }, [currentCategory, debouncedSearchInput, searchParams, setSearchParams, topicParams, trimmedSearchInput]);

  const categoryCounts = writingPosts.reduce<Record<WritingCategory, number>>(
    (acc, post) => {
      acc[post.category] += 1;
      return acc;
    },
    {
      Papers: 0,
      Cooking: 0,
      Science: 0,
      Misc: 0,
    },
  );

  const categoryFilteredPosts = currentCategory === "All"
    ? writingPosts
    : writingPosts.filter((post) => post.category === currentCategory);
  const categoryAndSearchFilteredPosts = normalizedQuery
    ? categoryFilteredPosts.filter((post) => post.searchText.includes(normalizedQuery))
    : categoryFilteredPosts;
  const matchingPosts = topicParams.length
    ? categoryAndSearchFilteredPosts.filter((post) => topicParams.every((topic) => post.tags?.includes(topic)))
    : categoryAndSearchFilteredPosts;

  const topicMap = new Map<string, number>();
  for (const post of categoryAndSearchFilteredPosts) {
    for (const tag of post.tags ?? []) {
      topicMap.set(tag, (topicMap.get(tag) ?? 0) + 1);
    }
  }
  for (const topic of topicParams) {
    if (!topicMap.has(topic)) {
      topicMap.set(topic, 0);
    }
  }
  const topicOptions = [...topicMap.entries()]
    .map(([tag, count]) => ({
      count,
      selected: topicParams.includes(tag),
      tag,
    }))
    .sort((a, b) => {
      if (a.selected !== b.selected) {
        return a.selected ? -1 : 1;
      }
      return b.count - a.count || a.tag.localeCompare(b.tag);
    });

  const featuredPosts = matchingPosts.filter((post) => post.featured);
  const featuredSlugs = new Set(featuredPosts.map((post) => post.slug));
  const feedPosts = matchingPosts.filter((post) => !featuredSlugs.has(post.slug));

  const writeParams = ({
    category,
    query,
    topics,
  }: {
    category: WritingFilterValue;
    query: string;
    topics: string[];
  }) => {
    const nextParams = buildWritingSearchParams({
      category,
      query: query.trim(),
      topics,
    });
    setSearchParams(nextParams, { replace: true });
  };

  const setCurrentCategory = (value: WritingFilterValue) => {
    writeParams({
      category: value,
      query: searchInput,
      topics: topicParams,
    });
  };

  const toggleTopic = (topic: string) => {
    const nextTopics = topicParams.includes(topic)
      ? topicParams.filter((value) => value !== topic)
      : [...topicParams, topic];
    writeParams({
      category: currentCategory,
      query: searchInput,
      topics: nextTopics,
    });
  };

  const clearAll = () => {
    setSearchInput("");
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  return {
    categoryCounts,
    clearAll,
    currentCategory,
    feedPosts,
    featuredPosts,
    hasActiveFilters: currentCategory !== "All" || topicParams.length > 0 || normalizedQuery.length > 0,
    searchInput,
    selectedTopics: topicParams,
    setCurrentCategory,
    setSearchInput,
    topicOptions,
    toggleTopic,
    visibleCount: matchingPosts.length,
  };
}
