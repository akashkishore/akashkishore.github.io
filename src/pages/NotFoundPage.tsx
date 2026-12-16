import type { JSX } from "react";
import { Link } from "react-router-dom";
import { ThreeColFrame } from "../components/layout/ThreeColFrame";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

// Shown for any address the site doesn't have. The writing pages use it with their own
// wording when a post doesn't exist.
export function NotFoundPage({
  label = "404",
  title = "Page not found.",
  message = "There's no page at this address.",
  backTo = "/",
  backLabel = "Go to the homepage",
  documentTitle = "Page not found",
}: {
  label?: string;
  title?: string;
  message?: string;
  backTo?: string;
  backLabel?: string;
  documentTitle?: string;
}): JSX.Element {
  useDocumentTitle(documentTitle);

  return (
    <ThreeColFrame>
      <section>
        <p className="eyebrow-label">{label}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">{message}</p>
        <Link to={backTo} className="mt-6 inline-block underline underline-offset-4">
          {backLabel}
        </Link>
      </section>
    </ThreeColFrame>
  );
}
