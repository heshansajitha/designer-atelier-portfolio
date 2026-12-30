import type { MetadataRoute } from "next";
import { getPosts, getStudies } from "@/lib/content";
import { getNavigation } from "@/lib/nav";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...getNavigation().all.map((item) => ({ url: absolute(item.href) })),
    ...getStudies().map((study) => ({ url: absolute(`/work/${study.slug}`) })),
    ...getPosts().map((post) => ({ url: absolute(`/journal/${post.slug}`), lastModified: post.date })),
  ];
}
