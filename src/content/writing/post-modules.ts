// Every post in ./posts, compiled by the MDX setup in vite.config.mts.
// This lives in its own file so tests can swap in sample posts instead
// (see src/test/fixtures/writing/post-modules.ts).
export const postModules = import.meta.glob("./posts/*.mdx", { eager: true });
