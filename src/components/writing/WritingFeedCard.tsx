import type { JSX } from "react";
import { Link } from "react-router-dom";
import type { WritingPost } from "../../content/types";
import { formatDateShort } from "../../lib/dates";

function WritingPaperBadge({ post }: { post: WritingPost }): JSX.Element | null {
  if (!post.paperTitle) {
    return null;
  }

  return (
    <span className="rounded-full border border-line px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-subtle">
      Paper
    </span>
  );
}

export function WritingFeedCard({ post }: { post: WritingPost }): JSX.Element {
  return (
    <article className="rounded-2xl border border-line p-5 transition-colors hover:border-neutral-400 dark:hover:border-neutral-600">
      <Link to={`/writing/${post.slug}`} className="group block">
        <div className="flex flex-col gap-4 md:flex-row md:items-start">
          {post.heroImage ? (
            <img
              src={post.heroImage}
              alt={post.heroAlt ?? post.title}
              loading="lazy"
              className="aspect-square w-full rounded-xl border border-line object-cover md:h-24 md:w-24 md:flex-none"
            />
          ) : null}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-subtle">
              <span>{post.category}</span>
              <span>·</span>
              <time dateTime={post.date}>{formatDateShort(post.date)}</time>
              <WritingPaperBadge post={post} />
            </div>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-primary group-hover:underline underline-offset-4">
              {post.title}
            </h3>
            <p className="mt-3 hidden text-base leading-relaxed text-muted md:block">{post.excerpt}</p>
            {post.tags?.length ? (
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
                {post.tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="pill-tag">
                    {tag}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </Link>
    </article>
  );
}
