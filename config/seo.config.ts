import type { SeoConfig } from "./types";

export const seoConfig: SeoConfig = {
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
    process.env.CF_PAGES_URL ||
    "https://example.com",
  siteName: "Perera Atelier",
  titleTemplate: "%s — Nadeesha Perera",
  defaultTitle: "Nadeesha Perera — Product & Brand Designer",
  description:
    "Product and brand designer in Colombo shaping fintech, commerce and identity systems, from research through shipped interface.",
  locale: "en_US",
  xHandle: "",
  ogImage: "/og.jpg",
  keywords: ["product designer", "brand designer", "UI UX portfolio", "design systems", "Colombo"],
  knowsAbout: [
    "Product design",
    "User experience research",
    "Design systems",
    "Brand identity",
    "Typography",
    "Accessibility",
  ],
  llmsNote:
    "Sample portfolio content. Case studies describe illustrative engagements until replaced by the owner.",
};
