import type { JSX } from "react";
import { CategoryList } from "../CategoryList";
import { Greeting } from "../Greeting";
import { SocialLinks } from "../SocialLinks";

// The default left sidebar: greeting, social links, and interests pinned to the bottom.
// On the homepage the greeting is the page's main heading.
export function LeftRail({ greetingIsPageHeading = false }: { greetingIsPageHeading?: boolean }): JSX.Element {
  return (
    <>
      <Greeting
        as={greetingIsPageHeading ? "h1" : "p"}
        className="text-4xl leading-tight lg:text-5xl lg:leading-[0.95]"
      />
      <SocialLinks
        iconsOnlyOnPhones
        className="mt-6 flex flex-wrap gap-4 text-muted lg:mt-8 lg:flex-col lg:gap-2"
      />
      <CategoryList className="mt-6 border-t border-neutral-400 pt-4 dark:border-neutral-800 lg:mt-auto lg:border-t-0 lg:pt-0" />
    </>
  );
}
