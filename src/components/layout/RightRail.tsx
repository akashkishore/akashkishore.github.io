import type { JSX } from "react";
import { contactContent } from "../../content/contact";
import { siteContent } from "../../content/site";

// The default right sidebar: portrait, with the email and copyright pinned to the bottom.
// On phones only the portrait shows; the page footer bits would sit oddly at the top.
export function RightRail(): JSX.Element {
  return (
    <>
      <img src={siteContent.portrait.src} alt={siteContent.portrait.alt} className="square-media" />
      <div className="mt-auto hidden text-sm lg:block">
        <div className="text-muted">{contactContent.email}</div>
        <div className="mt-4 text-xs text-neutral-400">© {new Date().getFullYear()}</div>
      </div>
    </>
  );
}
