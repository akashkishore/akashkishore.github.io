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
import { NotFoundPage } from "./NotFoundPage";

// Hero image and the post's details. On phones only the image shows here, above the title;
// the details sit under the title instead (see WritingArticleHeader), so they don't come first.
function WritingArticleLeftRail({ post }: { post: WritingPost }): JSX.Element {
  return (
    <>
      {post.heroImage ? (
        <figure className="space-y-3">
          <img
            src={post.heroImage}
            alt={post.heroAlt ?? post.title}
            className="square-media rounded-2xl border border-line"
          />
          {post.heroAlt ? <figcaption className="text-sm text-muted">{post.heroAlt}</figcaption> : null}
        </figure>
      ) : null}
      <WritingArticleMeta post={post} className={`hidden lg:block ${post.heroImage ? "mt-8" : ""}`} />
    </>
  );
}

export function WritingArticlePage(): JSX.Element {
  const { slug } = useParams<{ slug: string }>();
  const post = getWritingPostBySlug(slug);

  if (!post) {
    return (
      <NotFoundPage
        label="Writing"
        title="Post not found."
        message="The writing post you requested does not exist."
        backTo="/writing"
        backLabel="Back to writing"
        documentTitle="Post not found | Writing"
      />
    );
  }

  return <WritingArticle post={post} />;
}

function WritingArticle({ post }: { post: WritingPost }): JSX.Element {
  useDocumentTitle(`${post.title} | Writing`);
  const relatedPosts = getRelatedWritingPosts(post);

  return (
    <ThreeColFrame
      contentClassName="max-w-none"
      left={<WritingArticleLeftRail post={post} />}
      right={<WritingTableOfContents headings={post.headings} />}
      leftOnPhones={post.heroImage ? "above" : "hidden"}
      compactTop
    >
      <article className="lg:pb-16">
        <WritingArticleHeader post={post} className="mb-10" />

        <RenderErrorBoundary
          resetKey={post.slug}
          fallback={
            <div className="mt-10 rounded-2xl border border-line p-6 text-sm text-muted">
              This post failed to render. The rest of the page is still available.
            </div>
          }
        >
          <div className="writing-prose mt-10">
            <post.Content components={writingMdxComponents} />
          </div>
        </RenderErrorBoundary>

        {relatedPosts.length > 0 ? (
          <section className="mt-16 border-t border-line pt-8">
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
