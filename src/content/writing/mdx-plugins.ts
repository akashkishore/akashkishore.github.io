import type { Root as HastRoot } from "hast";
import { toString } from "hast-util-to-string";
import { valueToEstree } from "estree-util-value-to-estree";
import { SKIP, visit } from "unist-util-visit";
import type { WritingHeading } from "../types";

type VFileWithData = {
  data: {
    writingHeadings?: WritingHeading[];
    writingPlainText?: string;
  };
};

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[`’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function rehypeCollectWritingHeadings() {
  return (tree: HastRoot, file: VFileWithData): void => {
    const seen = new Map<string, number>();
    const headings: WritingHeading[] = [];

    visit(tree, "element", (node) => {
      if (node.tagName !== "h2" && node.tagName !== "h3") {
        return;
      }

      const text = toString(node).trim();
      if (!text) {
        return;
      }

      const baseId = slugify(text) || "section";
      const count = seen.get(baseId) ?? 0;
      seen.set(baseId, count + 1);
      const id = count === 0 ? baseId : `${baseId}-${count + 1}`;

      node.properties = {
        ...node.properties,
        id,
      };

      headings.push({
        depth: node.tagName === "h2" ? 2 : 3,
        id,
        text,
      });
    });

    file.data.writingHeadings = headings;
  };
}

// Code and MDX's embedded JSX/JavaScript aren't prose, so they are left out of the
// plain text used for word counts and search.
const nonProseTagNames = new Set(["pre", "code"]);
const nonProseNodeTypes = new Set([
  "mdxJsxFlowElement",
  "mdxJsxTextElement",
  "mdxFlowExpression",
  "mdxTextExpression",
  "mdxjsEsm",
]);

export function rehypeCollectWritingPlainText() {
  return (tree: HastRoot, file: VFileWithData): void => {
    const parts: string[] = [];

    visit(tree, (node) => {
      if (nonProseNodeTypes.has(node.type) || (node.type === "element" && nonProseTagNames.has(node.tagName))) {
        return SKIP;
      }

      if (node.type === "text") {
        parts.push(node.value);
      }

      return undefined;
    });

    file.data.writingPlainText = parts.join("").replace(/\s+/gu, " ").trim();
  };
}

function exportConst(name: string, value: unknown) {
  return {
    type: "ExportNamedDeclaration",
    declaration: {
      type: "VariableDeclaration",
      kind: "const",
      declarations: [
        {
          type: "VariableDeclarator",
          id: {
            type: "Identifier",
            name,
          },
          init: valueToEstree(value),
        },
      ],
    },
    source: null,
    specifiers: [],
  };
}

// Adds `tableOfContents` and `plainText` exports to every compiled post.
export function recmaExportWritingData() {
  return (tree: { body: unknown[] }, file: VFileWithData): void => {
    tree.body.push(
      exportConst("tableOfContents", file.data.writingHeadings ?? []),
      exportConst("plainText", file.data.writingPlainText ?? ""),
    );
  };
}
