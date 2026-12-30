import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeading, Section } from "@/components/ui/PageHeading";
import { asset } from "@/lib/asset";
import { getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Journal", "Essays on product design, typography and systems.", "/journal");

export default function JournalPage() {
  const posts = getPosts();
  if (!posts.length) notFound();
  const featured = posts.filter((post) => post.featured && post.cover);
  const years = [...new Set(posts.map((post) => post.date.slice(0, 4)))];
  return (
    <>
      <PageHeading kicker="Design journal" title="Notes from the bench.">
        Short essays on decisions, type and the handoff.
      </PageHeading>
      {featured.length ? (
        <Section label="Featured">
          <ul className="grid gap-8 md:grid-cols-2">
            {featured.slice(0, 2).map((post) => (
              <li key={post.slug} className="min-w-0">
                <Link href={`/journal/${post.slug}`} className="group block">
                  <img src={asset(post.cover!)} alt="" width={1200} height={750} loading="lazy" className="aspect-[16/10] w-full bg-mat object-cover" />
                  <span className="display mt-3 block text-3xl group-hover:text-link">{post.title}</span>
                  <span className="mt-1 block text-sm text-soft">{post.thesis}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
      {years.map((year) => (
        <Section key={year} label={year}>
          <ul>
            {posts
              .filter((post) => post.date.startsWith(year))
              .map((post) => (
                <li key={post.slug} className="border-b border-line">
                  <Link href={`/journal/${post.slug}`} className="group grid gap-x-5 gap-y-1 py-4 md:grid-cols-[4.5rem_minmax(0,1fr)_auto_4rem] md:items-baseline">
                    <time dateTime={post.date} className="mono text-xs text-muted">
                      {new Date(`${post.date}T00:00:00Z`).toLocaleDateString("en-GB", { day: "2-digit", month: "short", timeZone: "UTC" })}
                    </time>
                    <span className="min-w-0">
                      <span className="display block text-2xl group-hover:text-link">{post.title}</span>
                      <span className="block text-sm text-soft">{post.thesis}</span>
                    </span>
                    <span className="tag justify-self-start">{post.topic}</span>
                    <span className="mono text-xs text-muted md:text-right">{post.readMinutes} min</span>
                  </Link>
                </li>
              ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
