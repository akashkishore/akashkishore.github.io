// The writing categories, in the order the site lists them.
// To add a category, add it here; everything else picks it up.
export const writingCategories = ["Papers", "Cooking", "Science", "Misc"] as const;

export type WritingCategory = (typeof writingCategories)[number];

export function isWritingCategory(value: unknown): value is WritingCategory {
  return writingCategories.includes(value as WritingCategory);
}
