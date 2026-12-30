import { portfolioConfig } from "@config/portfolio.config";
import type { SocialKey } from "@config/types";
import { Icon, socialIcons } from "./Icon";

export function SocialLinks() {
  const links = (Object.entries(portfolioConfig.social) as [SocialKey, string][]).filter(([, url]) => url);
  if (!links.length) return null;
  return (
    <ul className="flex flex-wrap items-center gap-1">
      {links.map(([key, url]) => (
        <li key={key}>
          <a className="icon-btn" href={url} target="_blank" rel="noreferrer me" aria-label={socialIcons[key].label} title={socialIcons[key].label}>
            <Icon icon={socialIcons[key].icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
