import { type JSX, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { homeGreetingIntervalMs, homeGreetings } from "../content/home";
import { siteContent } from "../content/site";

// "Hello! I'm Akash.", with the greeting cycling through languages. It stays on the first
// one if the visitor has asked their system to reduce motion.
// It's the page's main heading (h1) on the homepage; elsewhere the page has its own.
export function Greeting({ as: Tag = "p", className }: { as?: "h1" | "p"; className?: string }): JSX.Element {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setGreetingIndex(0);
      return;
    }
    const intervalId = window.setInterval(() => {
      setGreetingIndex((current) => (current + 1) % homeGreetings.length);
    }, homeGreetingIntervalMs);

    return () => window.clearInterval(intervalId);
  }, [reduceMotion]);

  return (
    <Tag className={`font-semibold tracking-tight ${className ?? ""}`}>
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
    </Tag>
  );
}
