import type { JSX } from "react";
import type { WritingPost } from "../../content/types";
import { formatDateLong } from "../../lib/dates";

export function WritingArticleMeta({
  post,
  className,
}: {
  post: WritingPost;
  className?: string;
}): JSX.Element {
  return (
    <div className={className}>
      <div className="space-y-4 text-sm">
        <div>
          <p className="eyebrow-label">Category</p>
          <p className="mt-2 text-primary">{post.category}</p>
        </div>
        {post.tags?.length ? (
          <div>
            <p className="eyebrow-label">Topics</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="pill-tag text-xs text-muted">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ) : null}
        <div>
          <p className="eyebrow-label">Date</p>
          <time className="mt-2 block text-primary" dateTime={post.date}>{formatDateLong(post.date)}</time>
        </div>
        <div>
          <p className="eyebrow-label">Word count</p>
          <p className="mt-2 text-primary">{post.wordCount}</p>
        </div>
      </div>
    </div>
  );
}
