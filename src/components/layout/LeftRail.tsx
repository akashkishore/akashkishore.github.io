import { type JSX, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { homeGreetingIntervalMs, homeGreetings } from "../../content/home";
import { siteContent } from "../../content/site";
import { CategoryList } from "../CategoryList";
import { SocialLinks } from "../SocialLinks";

export function LeftRail(): JSX.Element {
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setGreetingIndex((current) => (current + 1) % homeGreetings.length);
    }, homeGreetingIntervalMs);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <aside className="layout-rail layout-rail--left layout-rail--viewport layout-rail--spacious">
      <div className="flex h-full flex-col pb-8">
        <div>
          <h2 className="text-5xl font-semibold leading-[0.95] tracking-tight">
            <span className="inline-flex min-h-[1.2em] items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={homeGreetings[greetingIndex]}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block"
                >
                  {homeGreetings[greetingIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
            <br />
            I&apos;m <span className="text-pop-accent">{siteContent.name}</span>.  
          </h2>
        </div>
        <SocialLinks className="social-link-list mt-8 text-muted" />
        <div className="mt-auto">
          <CategoryList />
        </div>
      </div>
    </aside>
  );
}
