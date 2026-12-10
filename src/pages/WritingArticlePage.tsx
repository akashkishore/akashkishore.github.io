import type { JSX } from "react";
import { useParams } from "react-router-dom";
import { getRelatedWritingPosts, getWritingPostBySlug } from "../content/writing";
import { writingMdxComponents } from "../content/writing/mdx-components";
import type { WritingPost } from "../content/types";
import { RenderErrorBoundary } from "../components/RenderErrorBoundary";
import { ThreeColFrame } from "../components/layout/ThreeColFrame";
import { WritingArticleHeader } from "../components/writing/WritingArticleHeader";
import { WritingArticleMeta } from "../components/writing/WritingArticleMeta";
import { WritingFeedCard } from "../components/writing/WritingFeedCard";
import { WritingTableOfContents } from "../components/writing/WritingTableOfContents";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { WritingNotFound } from "./WritingNotFound";

function WritingArticleLeftRail({ post }: { post: WritingPost }): JSX.Element {
  return (
    <aside className="layout-rail layout-rail--left layout-rail--fit layout-rail--detail gap-8">
      {post.heroImage ? (
        <figure className="space-y-3">
          <img
            src={post.heroImage}
            alt={post.heroAlt ?? post.title}
            className="square-media rounded-2xl border border-neutral-200 dark:border-neutral-800"
          />
          {post.heroAlt ? <figcaption className="text-sm text-muted">{post.heroAlt}</figcaption> : null}
        </figure>
      ) : null}
      <WritingArticleMeta post={post} />
    </aside>
  );
}

function WritingArticleRightRail({ post }: { post: WritingPost }): JSX.Element {
  return (
    <aside className="layout-rail layout-rail--right layout-rail--fit layout-rail--detail">
      <WritingTableOfContents headings={post.headings} />
    </aside>
  );
}

export function WritingArticlePage(): JSX.Element {
  const { slug } = useParams<{ slug: string }>();
  const post = getWritingPostBySlug(slug);

  useDocumentTitle(post ? `${post.title} | Writing` : "Writing");

  if (!post) {
    return <WritingNotFound />;
  }

  const relatedPosts = getRelatedWritingPosts(post);

  return (
    <ThreeColFrame
      contentClassName="max-w-none"
      leftSlot={<WritingArticleLeftRail post={post} />}
      rightSlot={<WritingArticleRightRail post={post} />}
      columnBreakpoint="lg"
    >
      <article className="pb-16 pt-6 lg:pt-0">
        {post.heroImage ? (
          <figure className="mb-8 space-y-3 lg:hidden">
            <img
              src={post.heroImage}
              alt={post.heroAlt ?? post.title}
              className="square-media rounded-2xl border border-neutral-200 dark:border-neutral-800"
            />
            {post.heroAlt ? <figcaption className="text-sm text-muted">{post.heroAlt}</figcaption> : null}
          </figure>
        ) : null}

        <WritingArticleHeader post={post} className="mb-10" />

        <RenderErrorBoundary
          resetKey={post.slug}
          fallback={
            <div className="mt-10 rounded-2xl border border-neutral-200 p-6 text-sm text-muted dark:border-neutral-800">
              This post failed to render. The rest of the page is still available.
            </div>
          }
        >
          <div className="writing-prose mt-10">
            <post.Content components={writingMdxComponents} />
          </div>
        </RenderErrorBoundary>

        {relatedPosts.length > 0 ? (
          <section className="mt-16 border-t border-neutral-200 pt-8 dark:border-neutral-800">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Related posts</h2>
              <span className="text-sm text-muted">{post.category}</span>
            </div>
            <div className="space-y-5">
              {relatedPosts.map((relatedPost) => (
                <WritingFeedCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </ThreeColFrame>
  );
}
