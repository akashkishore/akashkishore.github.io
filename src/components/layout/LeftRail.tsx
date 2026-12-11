import type { JSX } from "react";
import { CategoryList } from "../CategoryList";
import { Greeting } from "../Greeting";
import { SocialLinks } from "../SocialLinks";

// The default left sidebar: greeting, social links, and interests pinned to the bottom.
export function LeftRail(): JSX.Element {
  return (
    <>
      <Greeting className="text-4xl leading-tight lg:text-5xl lg:leading-[0.95]" />
      <SocialLinks
        iconsOnlyOnPhones
        className="mt-6 flex flex-wrap gap-4 text-muted lg:mt-8 lg:flex-col lg:gap-2"
      />
      <CategoryList className="mt-6 border-t border-neutral-400 pt-4 lg:mt-auto lg:border-t-0 lg:pt-0" />
    </>
  );
}
