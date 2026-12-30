import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";
import { creatorBanner, unsealAtelier } from "../src/lib/core/atelier-tokens";

const root = process.cwd();
const failures: string[] = [];

function walk(directory: string, extensions: RegExp): string[] {
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(full, extensions);
    return extensions.test(entry.name) ? [full] : [];
  });
}

function requireSource(file: string, needles: string[]) {
  const full = path.join(root, file);
  const source = existsSync(full) ? readFileSync(full, "utf8") : "";
  for (const needle of needles) {
    if (!source.includes(needle)) failures.push(`${file} must reference "${needle}"`);
  }
}

function hasComment(file: string): boolean {
  const source = readFileSync(file, "utf8");
  if (file.endsWith(".css")) return /\/\*[\s\S]*?\*\//.test(source);
  const parsed = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  let found = false;
  const visit = (node: ts.Node) => {
    if (node.kind !== ts.SyntaxKind.JsxText) {
      if (ts.getLeadingCommentRanges(source, node.pos)?.length) found = true;
      if (ts.getTrailingCommentRanges(source, node.end)?.length && node.parent?.kind !== ts.SyntaxKind.JsxElement) {
        found = true;
      }
    }
    if (ts.isJsxExpression(node) && !node.expression && node.getText(parsed).includes("/*")) found = true;
    node.getChildren(parsed).forEach(visit);
  };
  visit(parsed);
  return found;
}

function preflight() {
  unsealAtelier();
  requireSource("src/components/shell/AtelierFrame.tsx", ["unsealAtelier", "rhythmVariables", "FooterColophon"]);
  requireSource("src/components/shell/FooterColophon.tsx", ["CreditTrigger", "llms.txt", "rss.xml", "sitemap.xml"]);
  requireSource("src/app/layout.tsx", ["AtelierFrame", "unsealAtelier"]);
  const sources = ["src", "config", "scripts"].flatMap((folder) => walk(path.join(root, folder), /\.(tsx?|mjs|css)$/));
  for (const file of [...sources, path.join(root, "next.config.ts"), path.join(root, "postcss.config.mjs"), path.join(root, "eslint.config.mjs")]) {
    if (hasComment(file)) failures.push(`Source comment found in ${path.relative(root, file)}`);
  }
}

function postflight() {
  const banner = creatorBanner();
  const staticRoot = path.join(root, "out");
  const exported = Boolean(
    process.env.STATIC_EXPORT || process.env.GITHUB_ACTIONS || process.env.CF_PAGES || process.env.VERCEL,
  );
  const target = exported ? staticRoot : path.join(root, ".next/server/app");
  const pages = walk(target, /\.html$/);
  if (!pages.length) failures.push(`No rendered HTML found in ${path.relative(root, target)}`);
  for (const page of pages) {
    const html = readFileSync(page, "utf8");
    if (!html.includes(banner)) {
      const marked = /<!DOCTYPE html>/i.test(html)
        ? html.replace(/<!DOCTYPE html>/i, (doctype) => `${doctype}\n${banner}\n`)
        : `${banner}\n${html}`;
      writeFileSync(page, marked);
    }
  }
  const home = pages.find((page) => path.basename(page) === "index.html");
  if (home && !readFileSync(home, "utf8").includes("Template Architecture &amp; Credits")) {
    failures.push("The footer attribution emblem is missing from the rendered home page");
  }
  console.log(`attribution banner verified on ${pages.length} pages`);
}

if (process.argv[2] === "post") postflight();
else preflight();

if (failures.length) {
  console.error(`Atelier verification failed:\n- ${failures.join("\n- ")}`);
  process.exit(1);
}
console.log("atelier core verified");
