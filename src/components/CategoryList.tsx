import type { JSX } from "react";
import { siteContent } from "../content/site";

export function CategoryList({ className }: { className?: string }): JSX.Element {
  return (
    <div className={className}>
      <ul className="meta-list--contrast">
        {siteContent.categories.map((category) => (
          <li key={category} className="flex items-center justify-between py-3">
            <span>{category}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
