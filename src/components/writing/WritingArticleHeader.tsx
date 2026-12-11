import type { JSX } from "react";
import type { WritingPost } from "../../content/types";
import { WritingArticleMeta } from "./WritingArticleMeta";

export function WritingArticleHeader({
  post,
  className,
}: {
  post: WritingPost;
  className?: string;
}): JSX.Element {
  return (
    <header className={className}>
      <h1 className="text-4xl font-semibold tracking-tight text-pop-accent lg:text-5xl">{post.title}</h1>
      <p className="mt-4 text-base leading-relaxed text-muted">{post.excerpt}</p>
      {/* On wide screens the details are in the left sidebar instead. */}
      <WritingArticleMeta post={post} className="mt-6 lg:hidden" />
      <div className="mt-6">
        <PaperCitationCard post={post} />
      </div>
    </header>
  );
}

function PaperCitationCard({ post }: { post: WritingPost }): JSX.Element | null {
  if (!post.paperTitle && !post.paperVenue && !post.paperUrl) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-neutral-200 p-4 text-sm dark:border-neutral-800">
      <p className="eyebrow-label">Paper</p>
      <div className="mt-3 space-y-1 text-primary">
        {post.paperTitle ? <div className="font-medium">{post.paperTitle}</div> : null}
        {(post.paperVenue || post.paperYear) ? (
          <div className="text-muted">
            {[post.paperVenue, post.paperYear].filter(Boolean).join(" · ")}
          </div>
        ) : null}
        {post.paperUrl ? (
          <a href={post.paperUrl} className="inline-block underline underline-offset-4" target="_blank" rel="noreferrer">
            Open paper
          </a>
        ) : null}
      </div>
    </div>
  );
}
