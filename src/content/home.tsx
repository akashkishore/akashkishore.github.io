import type { HomeContent } from "./types";

export const homeContent: HomeContent = {
  headline: (
    <>
      2<sup>nd</sup> year computational biology PhD student at CMU-Pitt advised by{" "}
      <a href="https://jishnulab.org" target="_blank" rel="noreferrer" className="underline">
        Jishnu Das
      </a>
      . Interested in:
      <ul className="mt-3 list-outside list-disc space-y-2 pl-7">
        <li>Making biological machine learning models interpretable</li>
        <li>Protein design for immunological contexts</li>
      </ul>
    </>
  ),
};

export const homeGreetings = ["Hello!", "നമസ്കാരം!", "வணக்கம்!"];
export const homeGreetingIntervalMs = 2500;
