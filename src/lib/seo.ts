import type { Metadata } from "next";
import { portfolioConfig } from "@config/portfolio.config";
import { seoConfig } from "@config/seo.config";
import { asset } from "./asset";
import { getStudies } from "./content";

export const siteUrl = seoConfig.siteUrl.replace(/\/$/, "");

export const absolute = (path: string) => `${siteUrl}${path === "/" ? "/" : path}`;

export function pageMetadata(title: string, description: string, path: string, image = seoConfig.ogImage): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absolute(path) },
    openGraph: { title, description, url: absolute(path), images: [absolute(image)], siteName: seoConfig.siteName, locale: seoConfig.locale, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [absolute(image)], creator: seoConfig.xHandle || undefined },
  };
}

export function rootMetadata(): Metadata {
  return {
    ...pageMetadata(seoConfig.defaultTitle, seoConfig.description, "/"),
    metadataBase: new URL(`${siteUrl}/`),
    title: { default: seoConfig.defaultTitle, template: seoConfig.titleTemplate },
    keywords: seoConfig.keywords,
    icons: { icon: asset("/favicon.png"), apple: asset("/apple-touch-icon.png") },
  };
}

export function structuredData(): string {
  const { identity, social } = portfolioConfig;
  const person = {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: identity.fullName,
    jobTitle: identity.discipline,
    url: absolute("/"),
    image: absolute(identity.portrait),
    address: { "@type": "PostalAddress", addressLocality: identity.city },
    knowsAbout: seoConfig.knowsAbout,
    sameAs: Object.values(social).filter(Boolean),
  };
  const works = getStudies().map((study) => ({
    "@type": "CreativeWork",
    name: study.title,
    description: study.summary,
    url: absolute(`/work/${study.slug}`),
    image: absolute(study.cover),
    creator: { "@id": person["@id"] },
  }));
  return JSON.stringify({ "@context": "https://schema.org", "@graph": [person, ...works] }).replace(/</g, "\\u003c");
}
