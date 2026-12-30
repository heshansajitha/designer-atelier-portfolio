import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { asset } from "./asset";

export type Heading = { id: string; text: string; depth: number };

type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};

const textOf = (node: Node): string => node.value ?? (node.children ?? []).map(textOf).join("");

const element = (tagName: string, properties: Record<string, unknown>, children: Node[]): Node => ({
  type: "element",
  tagName,
  properties,
  children,
});

const text = (value: string): Node => ({ type: "text", value });

function tokenBlock(source: string): Node {
  const rows = source
    .trim()
    .split("\n")
    .map((line) => line.split(/:\s+/))
    .filter((parts) => parts.length === 2)
    .map(([name, value]) => {
      const hex = /^#[0-9a-f]{6}$/i.test(value.trim());
      const chip = hex ? [element("span", { className: ["token-chip"], style: `background:${value.trim()}` }, [])] : [];
      return element("div", { className: ["token-row"] }, [
        element("dt", {}, [text(name)]),
        element("dd", {}, [...chip, text(value.trim())]),
      ]);
    });
  return element("dl", { className: ["token-spec"] }, rows);
}

function atelierBlocks(headings: Heading[]) {
  return () => (tree: unknown) => {
    const visit = (node: Node) => {
      node.children = node.children?.map((child) => {
        if (child.tagName === "pre") {
          const code = child.children?.[0];
          const classes = (code?.properties?.className as string[] | undefined) ?? [];
          if (code && classes.includes("language-tokens")) return tokenBlock(textOf(code));
        }
        return child;
      });
      if (node.tagName === "h2" || node.tagName === "h3") {
        headings.push({ id: String(node.properties?.id ?? ""), text: textOf(node), depth: Number(node.tagName[1]) });
      }
      if (node.tagName === "img" && node.properties) {
        node.properties.src = asset(String(node.properties.src));
        node.properties.loading = "lazy";
        node.properties.decoding = "async";
      }
      if (node.tagName === "p") {
        const solid = (node.children ?? []).filter((child) => !(child.type === "text" && !child.value?.trim()));
        if (solid.length === 2 && solid.every((child) => child.tagName === "img")) {
          node.tagName = "div";
          node.properties = { className: ["compare"] };
          node.children = solid.map((image) =>
            element("figure", {}, [image, element("figcaption", {}, [text(String(image.properties?.alt ?? ""))])]),
          );
        }
      }
      if (node.tagName === "table") {
        node.properties = { ...node.properties };
      }
      if (node.tagName === "blockquote") {
        const paragraph = node.children?.find((child) => child.tagName === "p");
        const first = paragraph?.children?.[0];
        const match = first?.value ? /^\[!(NOTE|TIP|WARNING|DECISION)\]\s*/.exec(first.value) : null;
        if (match && first?.value !== undefined) {
          first.value = first.value.slice(match[0].length);
          node.tagName = "aside";
          node.properties = { className: ["callout"] };
          node.children = [
            element("strong", { className: ["callout-label"] }, [text(match[1].charAt(0) + match[1].slice(1).toLowerCase())]),
            ...(node.children ?? []),
          ];
        }
      }
      node.children?.forEach(visit);
    };
    visit(tree as Node);
  };
}

export async function renderMarkdown(source: string) {
  const headings: Heading[] = [];
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(atelierBlocks(headings))
    .use(rehypeStringify)
    .process(source);
  return { html: String(file), headings };
}
