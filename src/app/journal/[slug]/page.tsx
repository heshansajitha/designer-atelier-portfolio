import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/journal/ArticleView";
import { getPosts } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getPosts().map(({ slug }) => ({ slug }));
  return slugs.length ? slugs : [{ slug: "empty" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((item) => item.slug === slug);
  return post ? pageMetadata(post.title, post.thesis, `/journal/${slug}`) : {};
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  return <ArticleView post={posts[index]} newer={posts[index - 1]} older={posts[index + 1]} />;
}
