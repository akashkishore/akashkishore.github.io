import type { JSX, ReactNode } from "react";
import { LeftRail } from "./LeftRail";
import { RightRail } from "./RightRail";

export function ThreeColFrame({
  children,
  contentClassName,
  leftSlot,
  rightSlot,
  columnBreakpoint = "xl",
}: {
  children: ReactNode;
  contentClassName?: string;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  columnBreakpoint?: "lg" | "xl";
}): JSX.Element {
  const isLgBreakpoint = columnBreakpoint === "lg";
  const desktopScrollRegionClasses = isLgBreakpoint
    ? "lg:h-full lg:min-h-0 lg:overflow-y-auto"
    : "xl:h-full xl:min-h-0 xl:overflow-y-auto";
  const desktopViewportSpacerClass = isLgBreakpoint
    ? "hidden lg:block lg:h-[var(--layout-rail-viewport-tail-space)] lg:flex-none"
    : "hidden xl:block xl:h-[var(--layout-rail-viewport-tail-space)] xl:flex-none";
  const desktopFitSpacerClass = isLgBreakpoint
    ? "hidden lg:block lg:h-[var(--layout-rail-fit-tail-space)] lg:flex-none"
    : "hidden xl:block xl:h-[var(--layout-rail-fit-tail-space)] xl:flex-none";
  const wrapperClasses = [
    "mx-auto max-w-[1400px] px-5",
    isLgBreakpoint ? "lg:px-0" : "xl:px-0",
    "pt-16",
    isLgBreakpoint ? "lg:pt-0 lg:mt-12 lg:h-[calc(100vh-3rem)]" : "xl:pt-0 xl:mt-12 xl:h-[calc(100vh-3rem)]",
  ].join(" ");
  const frameClasses = [
    "flex flex-col gap-y-12",
    isLgBreakpoint ? "lg:flex-row lg:gap-x-10 lg:gap-y-0 lg:h-full lg:min-h-full lg:items-stretch" : "xl:flex-row xl:gap-x-10 xl:gap-y-0 xl:h-full xl:min-h-full xl:items-stretch",
    "px-4",
    isLgBreakpoint ? "lg:px-8" : "xl:px-8",
  ].join(" ");
  const leftRailClasses = [
    "hidden w-[300px] border-neutral-200 bg-[var(--layout-left-rail-bg)] dark:border-neutral-800",
    isLgBreakpoint ? "lg:flex lg:flex-none lg:basis-[300px] lg:border-r" : "xl:flex xl:flex-none xl:basis-[300px] xl:border-r",
    desktopScrollRegionClasses,
  ].join(" ");
  const rightRailClasses = [
    "hidden w-[280px] border-neutral-200 bg-[var(--layout-right-rail-bg)] dark:border-neutral-800",
    isLgBreakpoint ? "lg:flex lg:flex-shrink-0 lg:border-l" : "xl:flex xl:flex-shrink-0 xl:border-l",
    desktopScrollRegionClasses,
  ].join(" ");
  const mainClasses = [
    "bg-[var(--layout-center-bg)]",
    isLgBreakpoint ? "lg:flex-1 lg:px-8 lg:pb-[var(--layout-scroll-bottom-space)]" : "xl:flex-1 xl:px-8 xl:pb-[var(--layout-scroll-bottom-space)]",
    desktopScrollRegionClasses,
  ].join(" ");
  const innerClasses = [
    "mx-auto w-full min-h-full pt-10",
    isLgBreakpoint ? "lg:pt-12" : "xl:pt-12",
    contentClassName ?? "max-w-3xl",
  ].join(" ");
  const railInnerClasses = "w-full min-h-full";

  const renderRailSlot = (slot: ReactNode, defaultNode: ReactNode): JSX.Element => {
    const railContent = slot ?? defaultNode;
    const railElement = typeof railContent === "object" && railContent !== null && "props" in railContent
      ? (railContent as { props?: { className?: string } })
      : null;
    const usesFitRail = railElement?.props?.className?.includes("layout-rail--fit") ?? false;
    const spacerClassName = usesFitRail ? desktopFitSpacerClass : desktopViewportSpacerClass;

    return (
      <div className={railInnerClasses}>
        {railContent}
        <div aria-hidden="true" className={spacerClassName} />
      </div>
    );
  };

  return (
    <div className={wrapperClasses}>
      <div className={frameClasses}>
        <div className={leftRailClasses} data-scroll-region>
          {renderRailSlot(leftSlot, <LeftRail />)}
        </div>
        <main className={mainClasses} id="scroll-center" data-scroll-region>
          <div className={innerClasses}>{children}</div>
        </main>
        <div className={rightRailClasses} data-scroll-region>
          {renderRailSlot(rightSlot, <RightRail />)}
        </div>
      </div>
    </div>
  );
}
