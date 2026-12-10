import type { JSX } from "react";
import { siteContent } from "../content/site";

export function SocialLinks({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}): JSX.Element {
  return (
    <div className={className ?? (compact ? "flex flex-wrap gap-4 text-sm text-muted" : "social-link-list text-muted")}>
      {siteContent.socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          className={compact ? "inline-flex items-center justify-center" : "social-link"}
          target={compact ? undefined : "_blank"}
          rel={compact ? undefined : "noreferrer"}
        >
          <img
            src={social.icon}
            alt={compact ? social.label : ""}
            className={["h-4 w-4", social.iconClassName].filter(Boolean).join(" ")}
          />
          {compact ? null : <span>{social.label}</span>}
        </a>
      ))}
    </div>
  );
}
