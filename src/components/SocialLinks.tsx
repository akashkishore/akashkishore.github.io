import type { JSX } from "react";
import { siteContent } from "../content/site";

export function SocialLinks({
  className,
  iconsOnlyOnPhones = false,
}: {
  className?: string;
  /** Show just the icons on phones; the names are still read out by screen readers. */
  iconsOnlyOnPhones?: boolean;
}): JSX.Element {
  return (
    <div className={className}>
      {siteContent.socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          <img src={social.icon} alt="" className={["h-4 w-4", social.iconClassName].filter(Boolean).join(" ")} />
          <span className={iconsOnlyOnPhones ? "sr-only lg:not-sr-only" : undefined}>{social.label}</span>
        </a>
      ))}
    </div>
  );
}
