import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/work/CaseStudyView";
import { getStudies } from "@/lib/content";
import { absolute, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  const slugs = getStudies().map(({ slug }) => ({ slug }));
  return slugs.length ? slugs : [{ slug: "empty" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getStudies().find((item) => item.slug === slug);
  if (!study) return {};
  return {
    ...pageMetadata(study.title, study.summary, `/work/${slug}`),
    alternates: { canonical: absolute(`/work/${slug}`) },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const studies = getStudies();
  const index = studies.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  return <CaseStudyView study={studies[index]} next={studies[(index + 1) % studies.length]} />;
}
