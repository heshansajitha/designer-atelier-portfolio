import { seoConfig } from "@config/seo.config";
import { getPosts } from "@/lib/content";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const items = getPosts()
    .map(
      (post) =>
        `<item><title>${escape(post.title)}</title><link>${escape(absolute(`/journal/${post.slug}`))}</link><guid>${escape(absolute(`/journal/${post.slug}`))}</guid><pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate><description>${escape(post.thesis)}</description></item>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escape(seoConfig.siteName)} Journal</title><link>${escape(absolute("/journal"))}</link><description>${escape(seoConfig.description)}</description>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
