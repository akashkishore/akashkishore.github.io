import type { WritingHeading } from "../content/types";

const writingTocActivationOffsetPx = 112;
const writingTocFallbackScrollMarginTopPx = 96;

export function getScrollMarginTop(element: HTMLElement): number {
  const scrollMarginTop = Number.parseFloat(window.getComputedStyle(element).scrollMarginTop);
  return Number.isFinite(scrollMarginTop) ? scrollMarginTop : writingTocFallbackScrollMarginTopPx;
}

export function getElementTopWithinScrollContainer(container: HTMLElement, element: HTMLElement): number {
  const containerRect = container.getBoundingClientRect();
  const elementRect = element.getBoundingClientRect();
  return container.scrollTop + elementRect.top - containerRect.top;
}

export function getWritingActiveHeadingId(headings: WritingHeading[], container: HTMLElement): string {
  const activationLine = container.scrollTop + writingTocActivationOffsetPx;
  let activeId = headings[0]?.id ?? "";

  for (const heading of headings) {
    const element = document.getElementById(heading.id);
    if (!(element instanceof HTMLElement)) {
      continue;
    }

    const headingTop = getElementTopWithinScrollContainer(container, element);
    if (headingTop <= activationLine) {
      activeId = heading.id;
    } else {
      break;
    }
  }

  return activeId;
}
