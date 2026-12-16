import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls every column back to the top when the page changes, and to the section named
// after "#" in the address when there is one (e.g. "Contact" → /#contact).
export function ScrollToTop(): null {
  const { pathname, hash, key } = useLocation();
  // Each click on a link to a section is a new history entry with a new key, so following
  // the same link twice (after scrolling away) scrolls to the section again.
  const sectionLinkKey = hash ? key : "";

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const scrollRegions = document.querySelectorAll<HTMLElement>("[data-scroll-region]");
    scrollRegions.forEach((scrollRegion) => {
      scrollRegion.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      // Scrolls whichever column holds the section (or the whole page on phones).
      document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
    }
  }, [pathname, hash, sectionLinkKey]);

  return null;
}
