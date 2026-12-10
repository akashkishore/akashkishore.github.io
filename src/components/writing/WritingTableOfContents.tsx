import { type JSX, useEffect, useRef, useState } from "react";
import type { WritingHeading } from "../../content/types";
import {
  getElementTopWithinScrollContainer,
  getScrollMarginTop,
  getWritingActiveHeadingId,
} from "../../lib/scroll";

export function WritingTableOfContents({ headings }: { headings: WritingHeading[] }): JSX.Element {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");
  const pendingScrollTargetRef = useRef<{ id: string; top: number } | null>(null);

  useEffect(() => {
    setActiveId(headings[0]?.id ?? "");
    pendingScrollTargetRef.current = null;
  }, [headings]);

  useEffect(() => {
    if (headings.length === 0) {
      return;
    }

    const root = document.getElementById("scroll-center");
    if (!(root instanceof HTMLElement)) {
      return;
    }

    const syncActiveId = () => {
      setActiveId((currentId) => {
        const nextId = getWritingActiveHeadingId(headings, root);
        const pendingTarget = pendingScrollTargetRef.current;

        if (pendingTarget) {
          const hasReachedPendingTarget = Math.abs(root.scrollTop - pendingTarget.top) <= 8;
          if (hasReachedPendingTarget || nextId === pendingTarget.id) {
            pendingScrollTargetRef.current = null;
          } else if (currentId !== pendingTarget.id) {
            return pendingTarget.id;
          } else {
            return currentId;
          }
        }

        return currentId === nextId ? currentId : nextId;
      });
    };

    syncActiveId();
    root.addEventListener("scroll", syncActiveId, { passive: true });
    window.addEventListener("resize", syncActiveId);

    return () => {
      root.removeEventListener("scroll", syncActiveId);
      window.removeEventListener("resize", syncActiveId);
    };
  }, [headings]);

  if (headings.length === 0) {
    return (
      <div>
        <h2 className="eyebrow-label">Table of contents</h2>
        <p className="mt-4 text-sm text-muted">No section headings in this post.</p>
      </div>
    );
  }

  const scrollToHeading = (id: string) => {
    const root = document.getElementById("scroll-center");
    const element = document.getElementById(id);
    if (!(root instanceof HTMLElement) || !(element instanceof HTMLElement)) {
      return;
    }

    const targetTop = Math.max(0, getElementTopWithinScrollContainer(root, element) - getScrollMarginTop(element));
    pendingScrollTargetRef.current = { id, top: targetTop };
    root.scrollTo({ top: targetTop, behavior: "smooth" });
    setActiveId(id);
  };

  return (
    <div>
      <h2 className="eyebrow-label">Table of contents</h2>
      <nav className="mt-4">
        <ul className="space-y-3 text-sm">
          {headings.map((heading) => (
            <li key={heading.id} className={heading.depth === 3 ? "pl-4" : ""}>
              <button
                type="button"
                onClick={() => scrollToHeading(heading.id)}
                onMouseDown={(event) => event.preventDefault()}
                aria-current={activeId === heading.id ? "location" : undefined}
                className={`text-left ${activeId === heading.id ? "font-semibold text-primary" : "text-muted hover:text-primary"}`}
              >
                {heading.text}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
