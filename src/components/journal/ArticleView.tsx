import Link from "next/link";
import { renderBody, type Post } from "@/lib/content";
import { asset } from "@/lib/asset";
import { ReadingProgress } from "./ReadingProgress";

export async function ArticleView({ post, newer, older }: { post: Post; newer?: Post; older?: Post }) {
  const { html, headings } = await renderBody(post.body);
  const toc = headings.map((heading) => (
    <li key={heading.id} className={heading.depth === 3 ? "pl-3" : ""}>
      <a href={`#${heading.id}`} className="block py-1 text-soft hover:text-link">
        {heading.text}
      </a>
    </li>
  ));
  return (
    <article>
      <ReadingProgress />
      <div className="split py-12 sm:py-16">
        <aside className="hidden lg:block">
          {headings.length ? (
            <nav aria-label="Table of contents" className="sticky top-[calc(var(--header-h)+24px)] text-sm">
              <p className="rail-label mb-2">Contents</p>
              <ul>{toc}</ul>
            </nav>
          ) : null}
        </aside>
        <div className="min-w-0">
          <p className="mono flex flex-wrap gap-x-3 text-xs text-muted">
            <time dateTime={post.date}>{post.date}</time>
            <span>{post.readMinutes} min read</span>
          </p>
          <h1 className="display mt-3 max-w-3xl text-[clamp(2.5rem,6.5vw,4.5rem)]">{post.title}</h1>
          <p className="mt-4 flex flex-wrap gap-2">
            {[post.topic, ...post.tags].map((tag) => (
              <span key={tag} className="hl text-xs font-semibold">
                {tag}
              </span>
            ))}
          </p>
          {headings.length ? (
            <details className="mt-6 border-y border-line py-2 lg:hidden">
              <summary className="rail-label cursor-pointer py-1">Contents</summary>
              <ul className="text-sm">{toc}</ul>
            </details>
          ) : null}
          {post.cover ? <img src={asset(post.cover)} alt="" width={1200} height={750} className="mt-8 aspect-[16/9] w-full max-w-3xl bg-mat object-cover" /> : null}
          <div className="prose-atelier mt-8" dangerouslySetInnerHTML={{ __html: html }} />
          <nav aria-label="More essays" className="mt-14 grid max-w-3xl gap-4 border-t border-line pt-6 sm:grid-cols-2">
            {older ? (
              <Link href={`/journal/${older.slug}`} className="hover:text-link">
                <span className="rail-label block">Previous</span>
                <span className="display text-2xl">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer ? (
              <Link href={`/journal/${newer.slug}`} className="hover:text-link sm:text-right">
                <span className="rail-label block">Next</span>
                <span className="display text-2xl">{newer.title}</span>
              </Link>
            ) : null}
          </nav>
        </div>
      </div>
    </article>
  );
}
