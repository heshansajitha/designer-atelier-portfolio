import { config, type IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBehance,
  faDribbble,
  faFigma,
  faGithub,
  faInstagram,
  faLinkedin,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import type { SocialKey } from "@config/types";

config.autoAddCss = false;

export const socialIcons: Record<SocialKey, { icon: IconDefinition; label: string }> = {
  dribbble: { icon: faDribbble, label: "Dribbble" },
  behance: { icon: faBehance, label: "Behance" },
  figma: { icon: faFigma, label: "Figma" },
  github: { icon: faGithub, label: "GitHub" },
  linkedin: { icon: faLinkedin, label: "LinkedIn" },
  x: { icon: faXTwitter, label: "X" },
  instagram: { icon: faInstagram, label: "Instagram" },
};

export function Icon({ icon, className }: { icon: IconDefinition; className?: string }) {
  return <FontAwesomeIcon icon={icon} className={className} aria-hidden="true" />;
}
