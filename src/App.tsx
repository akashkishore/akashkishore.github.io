import type { JSX } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { TopBar } from "./components/layout/TopBar";
import { HomePage } from "./pages/HomePage";
import { InfoPage } from "./pages/InfoPage";
import { WritingArticlePage } from "./pages/WritingArticlePage";
import { WritingIndexPage } from "./pages/WritingIndexPage";
import { ThemeProvider } from "./theme";

export default function App(): JSX.Element {
  return (
    <ThemeProvider>
      <HashRouter>
        <ScrollToTop />
        <TopBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/info" element={<InfoPage />} />
          <Route path="/writing" element={<WritingIndexPage />} />
          <Route path="/writing/:slug" element={<WritingArticlePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </HashRouter>
    </ThemeProvider>
  );
}
