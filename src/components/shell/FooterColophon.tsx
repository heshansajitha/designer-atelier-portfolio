import Link from "next/link";
import { faRobot, faRss, faSitemap } from "@fortawesome/free-solid-svg-icons";
import { portfolioConfig } from "@config/portfolio.config";
import { asset } from "@/lib/asset";
import type { NavItem } from "@/lib/nav";
import { Icon } from "../ui/Icon";
import { SocialLinks } from "../ui/SocialLinks";
import { CreditTrigger } from "./CreditTrigger";
import { PaletteTrigger } from "./PaletteTrigger";

export function FooterColophon({ pages }: { pages: NavItem[] }) {
  const { identity } = portfolioConfig;
  const feeds = [
    { href: "/rss.xml", label: "RSS", icon: faRss },
    { href: "/llms.txt", label: "llms.txt", icon: faRobot },
    { href: "/sitemap.xml", label: "Sitemap", icon: faSitemap },
  ];
  return (
    <footer data-chrome className="border-t border-line">
      <div className="shell split py-12">
        <p className="rail-label">Colophon</p>
        <div className="min-w-0">
          <p className="display text-[clamp(1.8rem,4vw,2.8rem)]">
            Have a product that needs to <em className="text-link">read clearly?</em>
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link href="/contact" className="btn btn-signal">
              Start a project brief
            </Link>
            <SocialLinks />
          </div>
          <nav aria-label="Footer" className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {pages.map((page) => (
              <Link key={page.href} href={page.href} className="text-soft hover:text-link">
                {page.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="shell flex flex-wrap items-center justify-between gap-3 py-3">
          <p className="text-xs text-muted">
            {identity.studioName} · {identity.city} · Set in Instrument Serif and Plus Jakarta Sans
          </p>
          <ul aria-label="Technical utilities" className="flex items-center gap-1">
            {feeds.map((feed) => (
              <li key={feed.href}>
                <a className="utility" href={asset(feed.href)} aria-label={feed.label} title={feed.label}>
                  <Icon icon={feed.icon} className="!h-4 !w-4" />
                </a>
              </li>
            ))}
            <li>
              <PaletteTrigger />
            </li>
            <li>
              <CreditTrigger />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
