import { portfolioConfig } from "@config/portfolio.config";
import { seoConfig } from "@config/seo.config";
import { getPosts, getStudies } from "@/lib/content";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const { identity, capabilities, brandArchive, social, sections } = portfolioConfig;
  const lines = [
    `# ${identity.fullName} — ${identity.discipline}`,
    "",
    `> ${seoConfig.description}`,
    "",
    seoConfig.llmsNote,
    "",
    "## Specialties",
    ...capabilities.map((group) => `- ${group.group}: ${group.items.map((item) => item.label).join(", ")}`),
    "",
    "## Case studies",
    ...getStudies().map((study) => `- [${study.title}](${absolute(`/work/${study.slug}`)}): ${study.summary} ${study.impactMetric}`.trim()),
    "",
    ...(sections.enableBrandArchive && brandArchive.length
      ? ["## Visual systems", ...brandArchive.map((item) => `- ${item.title} (${item.kind}, ${item.year}): ${item.note}`), ""]
      : []),
    ...(getPosts().length ? ["## Writing", ...getPosts().map((post) => `- [${post.title}](${absolute(`/journal/${post.slug}`)}): ${post.thesis}`), ""] : []),
    "## Contact",
    `- Email: ${identity.email}`,
    `- Location: ${identity.city} (${identity.timezone})`,
    `- Availability: ${identity.availability.label}`,
    `- Project brief: ${absolute("/contact")}`,
    ...Object.entries(social).flatMap(([key, url]) => (url ? [`- ${key}: ${url}`] : [])),
  ];
  return new Response(`${lines.join("\n")}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
