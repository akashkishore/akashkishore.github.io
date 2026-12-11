import { type JSX, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { homeGreetingIntervalMs, homeGreetings } from "../content/home";
import { siteContent } from "../content/site";

// "Hello! I'm Akash.", with the greeting cycling through languages.
export function Greeting({ className }: { className?: string }): JSX.Element {
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setGreetingIndex((current) => (current + 1) % homeGreetings.length);
    }, homeGreetingIntervalMs);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <h2 className={`font-semibold tracking-tight ${className ?? ""}`}>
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
  );
}
