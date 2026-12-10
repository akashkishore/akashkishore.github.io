import type { JSX } from "react";
import { Link } from "react-router-dom";
import { ThreeColFrame } from "../components/layout/ThreeColFrame";

export function WritingNotFound(): JSX.Element {
  return (
    <ThreeColFrame columnBreakpoint="lg">
      <section className="pt-6 lg:pt-0">
        <p className="eyebrow-label">Writing</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Post not found.</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          The writing post you requested does not exist.
        </p>
        <Link to="/writing" className="mt-6 inline-block underline underline-offset-4">
          Back to writing
        </Link>
      </section>
    </ThreeColFrame>
  );
}
