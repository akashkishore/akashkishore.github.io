import { type JSX, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { contactContent } from "../content/contact";
import { homeContent, homeGreetingIntervalMs, homeGreetings } from "../content/home";
import { siteContent } from "../content/site";
import { CategoryList } from "../components/CategoryList";
import { SocialLinks } from "../components/SocialLinks";
import { ThreeColFrame } from "../components/layout/ThreeColFrame";
import { RecentWritingPreview } from "../components/writing/RecentWritingPreview";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const formatOrdinals = (text: string): string =>
  text.replace(/\b(\d+)(st|nd|rd|th)\b/g, (_match: string, number: string, suffix: string) => `${number}<sup>${suffix}</sup>`);

export function HomePage(): JSX.Element {
  useDocumentTitle("");
  const formattedHeadline = formatOrdinals(homeContent.headline);
  const [greetingIndex, setGreetingIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setGreetingIndex((current) => (current + 1) % homeGreetings.length);
    }, homeGreetingIntervalMs);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <ThreeColFrame columnBreakpoint="lg">
      <section className="mobile-stack pt-6">
        <div>
          <h2 className="text-4xl font-semibold leading-tight tracking-tight">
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
        <SocialLinks compact />
        <div className="border-t border-neutral-400 pt-4">
          <CategoryList />
        </div>
      </section>
      <section className="mobile-stack mobile-divider-section mt-10 text-sm">
        <div>
          <img src={siteContent.portrait.src} alt={siteContent.portrait.alt} className="square-media" />
        </div>
      </section>
      <section className="pt-6 xl:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-2xl leading-snug md:text-2xl"
          dangerouslySetInnerHTML={{ __html: formattedHeadline }}
        />
      </section>
      <br />
      <span className="text-2xl text-muted">This website is a work in progress. 👷🏾‍♂️</span>
      <section id="contact" className="mb-12 mt-12">
        <h3 className="mb-2 text-lg font-semibold">{contactContent.heading}</h3>
        <p className="text-primary">{contactContent.description} {contactContent.email}</p>
      </section>
      <RecentWritingPreview />
    </ThreeColFrame>
  );
}
