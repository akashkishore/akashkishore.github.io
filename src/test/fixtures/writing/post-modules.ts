// Sample posts for tests, used in place of src/content/writing/post-modules.ts:
//   vi.mock("<path to>/content/writing/post-modules", () => import("<path to>/test/fixtures/writing/post-modules"));
// Keeping tests on these fixed posts means writing or editing a real post can't break them.
export const postModules = import.meta.glob("./posts/*.mdx", { eager: true });
