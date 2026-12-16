import type { JSX } from "react";
import { motion } from "framer-motion";
import { contactContent } from "../content/contact";
import { homeContent } from "../content/home";
import { LeftRail } from "../components/layout/LeftRail";
import { ThreeColFrame } from "../components/layout/ThreeColFrame";
import { RecentWritingPreview } from "../components/writing/RecentWritingPreview";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function HomePage(): JSX.Element {
  useDocumentTitle("");

  // Uses the default sidebars (greeting on the left, portrait on the right).
  // On phones both go above the main text.
  return (
    <ThreeColFrame left={<LeftRail greetingIsPageHeading />} leftOnPhones="above" rightOnPhones="above">
      <section>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-2xl/snug md:leading-8"
        >
          {homeContent.headline}
        </motion.div>
      </section>
      <br />
      <span className="text-2xl text-muted">This website is a work in progress. 👷🏾‍♂️</span>
      {/* "Contact" in the top bar scrolls here. scroll-mt keeps it clear of the fixed top bar. */}
      <section id="contact" className="mb-12 mt-12 scroll-mt-20">
        <h2 className="mb-2 text-lg font-semibold">{contactContent.heading}</h2>
        <p className="text-primary">{contactContent.description} {contactContent.email}</p>
      </section>
      <RecentWritingPreview />
    </ThreeColFrame>
  );
}
