import type { JSX } from "react";
import { Link } from "react-router-dom";
import { writingPosts } from "../../content/writing";
import { formatDateShort } from "../../lib/dates";

export function RecentWritingPreview(): JSX.Element {
  const recentPosts = writingPosts.slice(0, 2);

  return (
    <section className="mt-20">
      <div className="mb-5 flex items-end justify-between">
        <h2 className="text-lg font-semibold">Recent writing</h2>
        <Link to="/writing" className="text-xs text-muted hover:underline underline-offset-4">
          View all
        </Link>
      </div>
      <div className="space-y-5">
        {recentPosts.map((post) => (
          <article key={post.slug} className="border-t border-neutral-200 pt-5 first:border-t-0 first:pt-0">
            <Link to={`/writing/${post.slug}`} className="group block">
              <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-neutral-500">
                <span>{post.category}</span>
                <span>·</span>
                <time dateTime={post.date}>{formatDateShort(post.date)}</time>
              </div>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-primary group-hover:underline underline-offset-4">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
