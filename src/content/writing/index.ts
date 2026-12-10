import type { WritingCategory, WritingHeading, WritingMeta, WritingPost } from "../types";
import { postModules } from "./post-modules";

// The extra exports come from the MDX plugins in ./mdx-plugins.ts.
type MdxModule = {
  default: WritingPost["Content"];
  frontmatter?: WritingMeta;
  tableOfContents?: WritingHeading[];
  plainText?: string;
};

const categoryOrder: WritingCategory[] = ["Papers", "Cooking", "Science", "Misc"];
const categorySet = new Set<WritingCategory>(categoryOrder);

function ensureMeta(value: WritingMeta | undefined, modulePath: string): WritingMeta {
  if (!value) {
    throw new Error(`Writing module "${modulePath}" is missing frontmatter`);
  }

  const requiredFields: Array<keyof WritingMeta> = ["slug", "title", "date", "excerpt", "category"];
  for (const field of requiredFields) {
    if (!value[field]) {
      throw new Error(`Writing module "${modulePath}" is missing required field "${field}"`);
    }
  }

  if (!categorySet.has(value.category)) {
    throw new Error(`Writing module "${modulePath}" has invalid category "${value.category}"`);
  }

  if (Number.isNaN(Date.parse(value.date))) {
    throw new Error(`Writing module "${modulePath}" has invalid date "${value.date}"`);
  }

  const fileSlug = modulePath.split("/").pop()?.replace(/\.mdx$/, "");
  if (fileSlug && fileSlug !== value.slug) {
    throw new Error(`Writing module "${modulePath}" slug "${value.slug}" must match filename "${fileSlug}"`);
  }

  return value;
}

function ensurePlainText(value: string | undefined, modulePath: string): string {
  if (typeof value !== "string") {
    throw new Error(`Writing module "${modulePath}" is missing its plainText export; check the MDX plugins in vite.config.mts`);
  }

  return value;
}

function buildSearchText(plainText: string, meta: WritingMeta): string {
  return [meta.title, meta.excerpt, ...(meta.tags ?? []), plainText].join(" ").toLowerCase();
}

function formatWordCount(plainText: string): string {
  // Only count tokens with a letter or digit in them, so a stray "—" isn't a word.
  const words = plainText.split(/\s+/u).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
  return `${words} words`;
}

export const writingPosts: WritingPost[] = Object.entries(postModules as Record<string, MdxModule>)
  .map(([modulePath, moduleValue]) => {
    const meta = ensureMeta(moduleValue.frontmatter, modulePath);
    const plainText = ensurePlainText(moduleValue.plainText, modulePath);

    return {
      ...meta,
      Content: moduleValue.default,
      wordCount: formatWordCount(plainText),
      searchText: buildSearchText(plainText, meta),
      headings: moduleValue.tableOfContents ?? [],
    };
  })
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export const writingCategories = categoryOrder;

export function getWritingPostBySlug(slug: string | undefined): WritingPost | undefined {
  return writingPosts.find((post) => post.slug === slug);
}

export function getFeaturedWritingPosts(): WritingPost[] {
  return writingPosts.filter((post) => post.featured);
}

export function getRelatedWritingPosts(post: WritingPost, limit = 2): WritingPost[] {
  return writingPosts.filter((candidate) => candidate.slug !== post.slug && candidate.category === post.category).slice(0, limit);
}
