import type { JSX } from "react";
import { contactContent } from "../../content/contact";
import { siteContent } from "../../content/site";

export function RightRail(): JSX.Element {
  return (
    <aside className="layout-rail layout-rail--right layout-rail--viewport layout-rail--spacious pl-8">
      <div className="flex h-full flex-col pb-8">
        <div>
          <img src={siteContent.portrait.src} alt={siteContent.portrait.alt} className="square-media" />
        </div>
        <div className="mt-auto text-sm">
          <div className="space-y-1 text-muted">{contactContent.email}</div>
          <div className="mt-4 text-xs text-neutral-400">© {new Date().getFullYear()}</div>
        </div>
      </div>
    </aside>
  );
}
