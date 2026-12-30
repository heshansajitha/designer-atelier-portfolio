import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { portfolioConfig } from "@config/portfolio.config";
import type { Swatch, TypographyPairing, WorkCategory } from "@config/types";
import { renderMarkdown, type Heading } from "./markdown";

export type Hotspot = { x: number; y: number; label: string; rationale: string; impact: string };

export type Study = {
  slug: string;
  title: string;
  summary: string;
  client: string;
  year: string;
  role: string;
  categories: WorkCategory[];
  featured: boolean;
  showcase: "compare" | "stage";
  order: number;
  impactMetric: string;
  cover: string;
  mobile?: string;
  beforeImage?: string;
  afterImage?: string;
  critiqueImage?: string;
  hotspots: Hotspot[];
  palette: Swatch[];
  typography?: TypographyPairing;
  spacing: { token: string; value: number }[];
  gallery: { src: string; alt: string; width: number; height: number }[];
  externalUrl?: string;
  favicon?: string;
  body: string;
};

export type Post = {
  slug: string;
  title: string;
  thesis: string;
  date: string;
  topic: string;
  tags: string[];
  featured: boolean;
  cover?: string;
  readMinutes: number;
  body: string;
};

export type SyncedProject = {
  url: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  favicon: string;
};

const root = process.cwd();

function markdownFiles(folder: string) {
  const directory = path.join(root, "content", folder);
  if (!existsSync(directory)) return [];
  return readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => ({
      slug: file.replace(/\.md$/, ""),
      ...matter(readFileSync(path.join(directory, file), "utf8")),
    }));
}

function syncedProjects(): SyncedProject[] {
  const file = path.join(root, "generated", "projects.json");
  if (!existsSync(file)) return [];
  return JSON.parse(readFileSync(file, "utf8")) as SyncedProject[];
}

export function getStudies(): Study[] {
  const written: Study[] = markdownFiles("work").map(({ slug, data, content }) => ({
    slug,
    title: String(data.title ?? slug),
    summary: String(data.summary ?? ""),
    client: String(data.client ?? ""),
    year: String(data.year ?? ""),
    role: String(data.role ?? ""),
    categories: data.categories ?? [],
    featured: Boolean(data.featured),
    showcase: data.showcase === "stage" ? "stage" : "compare",
    order: Number(data.order ?? 50),
    impactMetric: String(data.impactMetric ?? ""),
    cover: String(data.cover ?? "/images/project-fallback.jpg"),
    mobile: data.mobile,
    beforeImage: data.beforeImage,
    afterImage: data.afterImage,
    critiqueImage: data.critiqueImage,
    hotspots: data.hotspots ?? [],
    palette: data.palette ?? [],
    typography: data.typography,
    spacing: data.spacing ?? [],
    gallery: data.gallery ?? [],
    body: content,
  }));

  const synced = syncedProjects();
  const shipped: Study[] = portfolioConfig.shippedProjects.flatMap((project, index) => {
    const found = synced.find((entry) => entry.url === project.url);
    const slug = project.slug ?? found?.slug;
    if (!slug || written.some((study) => study.slug === slug)) return [];
    return [
      {
        slug,
        title: project.customTitle ?? found?.title ?? slug,
        summary: project.customSummary ?? found?.description ?? "",
        client: project.client ?? "",
        year: project.year ?? "",
        role: project.role ?? "",
        categories: project.categories ?? ["Product UX"],
        featured: Boolean(project.featured),
        showcase: "stage" as const,
        order: 100 + index,
        impactMetric: project.impactMetric ?? "",
        cover: found?.image || "/images/project-fallback.jpg",
        hotspots: [],
        palette: project.palette ?? [],
        typography: project.typographyPairing,
        spacing: [],
        gallery: [],
        externalUrl: project.url,
        favicon: found?.favicon,
        body: "",
      },
    ];
  });

  return [...written, ...shipped].sort((a, b) => a.order - b.order);
}

export function getPosts(): Post[] {
  if (!portfolioConfig.sections.enableJournal) return [];
  return markdownFiles("journal")
    .map(({ slug, data, content }) => ({
      slug,
      title: String(data.title ?? slug.replace(/-/g, " ")),
      thesis: String(data.thesis ?? ""),
      date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "1970-01-01"),
      topic: String(data.topic ?? "Notes"),
      tags: data.tags ?? [],
      featured: Boolean(data.featured),
      cover: data.cover,
      readMinutes: Math.max(1, Math.ceil(content.split(/\s+/).length / 220)),
      body: content,
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function renderBody(body: string): Promise<{ html: string; headings: Heading[] }> {
  return renderMarkdown(body);
}
