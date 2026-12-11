import type { JSX, ReactNode } from "react";
import { LeftRail } from "./LeftRail";
import { RightRail } from "./RightRail";

/** Where a sidebar goes on screens narrower than 1024px, where the three columns become one. */
export type PhonePlacement = "above" | "below" | "hidden";

// From 1024px wide ("lg" in Tailwind), the page is three columns side by side, and each
// column scrolls on its own. Narrower than that, the columns stack into one, and each
// sidebar goes above or below the main column, or is left out, as the page asks.
//
// Every sidebar and the main column start the same distance below the top bar
// (5rem, or 3rem with `compactTop`), so their first lines line up.
export function ThreeColFrame({
  children,
  contentClassName = "max-w-3xl",
  left = <LeftRail />,
  right = <RightRail />,
  leftOnPhones = "hidden",
  rightOnPhones = "hidden",
  compactTop = false,
}: {
  children: ReactNode;
  contentClassName?: string;
  left?: ReactNode;
  right?: ReactNode;
  leftOnPhones?: PhonePlacement;
  rightOnPhones?: PhonePlacement;
  compactTop?: boolean;
}): JSX.Element {
  const topSpace = compactTop ? "lg:pt-12" : "lg:pt-20";

  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-32 lg:mt-12 lg:h-[calc(100vh-3rem)] lg:p-0">
      <div className="flex flex-col gap-y-10 px-4 lg:h-full lg:flex-row lg:gap-x-10 lg:px-8">
        <Sidebar side="left" onPhones={leftOnPhones} topSpace={topSpace}>
          {left}
        </Sidebar>
        <main id="scroll-center" data-scroll-region className="lg:h-full lg:flex-1 lg:overflow-y-auto lg:px-8 lg:pb-16">
          <div className={`mx-auto min-h-full w-full ${topSpace} ${contentClassName}`}>{children}</div>
        </main>
        <Sidebar side="right" onPhones={rightOnPhones} topSpace={topSpace}>
          {right}
        </Sidebar>
      </div>
    </div>
  );
}

function Sidebar({
  side,
  onPhones,
  topSpace,
  children,
}: {
  side: "left" | "right";
  onPhones: PhonePlacement;
  topSpace: string;
  children: ReactNode;
}): JSX.Element {
  // On phones the columns are a flex column: the left sidebar is moved to the top,
  // and a right sidebar placed "above" goes just after it, before the main column.
  const phoneClasses = {
    above: side === "left" ? "-order-2" : "-order-1",
    below: "",
    hidden: "hidden",
  }[onPhones];
  const sideClasses = side === "left" ? "lg:w-[300px] lg:border-r" : "lg:w-[280px] lg:border-l";
  const paddingClasses = side === "left" ? "lg:pr-10" : "lg:pl-10";

  return (
    <div
      data-scroll-region
      className={`${phoneClasses} border-neutral-200 dark:border-neutral-800 lg:order-none lg:block lg:h-full lg:flex-none lg:overflow-y-auto ${sideClasses}`}
    >
      {/* At full width, the sidebar is at least as tall as the window, so content can be pinned to its bottom with mt-auto. */}
      <aside className={`lg:flex lg:min-h-full lg:flex-col lg:pb-8 ${topSpace} ${paddingClasses}`}>{children}</aside>
    </div>
  );
}
