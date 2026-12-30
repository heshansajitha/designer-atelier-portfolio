import { portfolioConfig } from "@config/portfolio.config";
import { getPosts } from "./content";

export type NavItem = { href: string; label: string };

export function getSections() {
  const { sections, brandArchive, process, experience } = portfolioConfig;
  return {
    archive: sections.enableBrandArchive && brandArchive.length > 0,
    playground: sections.enablePlayground,
    process: sections.enableProcess && process.length > 0,
    journal: sections.enableJournal && getPosts().length > 0,
    resume: experience.length > 0,
  };
}

export function getNavigation(): { primary: NavItem[]; all: NavItem[] } {
  const enabled = getSections();
  const pick = (items: (NavItem & { show: boolean })[]) =>
    items.filter((item) => item.show).map(({ href, label }) => ({ href, label }));
  const primary = pick([
    { href: "/work", label: "Work", show: true },
    { href: "/brand-archive", label: "Archive", show: enabled.archive },
    { href: "/process", label: "Process", show: enabled.process },
    { href: "/journal", label: "Journal", show: enabled.journal },
    { href: "/about", label: "About", show: true },
    { href: "/resume", label: "Resume", show: enabled.resume },
  ]);
  const extra = pick([
    { href: "/playground", label: "Playground", show: enabled.playground },
    { href: "/uses", label: "Uses", show: portfolioConfig.uses.length > 0 },
    { href: "/contact", label: "Contact", show: true },
  ]);
  return { primary, all: [{ href: "/", label: "Home" }, ...primary, ...extra] };
}
