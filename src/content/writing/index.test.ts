import { getWritingPostBySlug } from ".";

vi.mock("./post-modules", () => import("../../test/fixtures/writing/post-modules"));

test("word count covers the post body, skipping frontmatter, code and lone punctuation", () => {
  // choosing-a-pan.mdx: 12 (first paragraph, "stainless-steel" is one word)
  // + 3 (heading) + 7 (list) + 6 (last line, without `oil` or "—"); the code block isn't counted.
  expect(getWritingPostBySlug("choosing-a-pan")?.wordCount).toBe("28 words");
});

test("search text includes the post body, not just the title and excerpt", () => {
  const post = getWritingPostBySlug("why-calibration-beats-confidence");

  expect(post?.searchText).toContain("model confidence is seductive");
  expect(post?.searchText).not.toContain("slug:");
});

test("search text leaves out code blocks", () => {
  expect(getWritingPostBySlug("choosing-a-pan")?.searchText).not.toContain("code blocks are not counted");
});
