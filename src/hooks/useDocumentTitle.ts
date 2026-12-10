import { useEffect } from "react";
import { siteContent } from "../content/site";

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title ? `${title} | ${siteContent.name}` : siteContent.name;
  }, [title]);
}
