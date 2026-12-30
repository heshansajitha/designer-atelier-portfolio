import type { CSSProperties, ReactNode } from "react";
import { portfolioConfig } from "@config/portfolio.config";
import { themeConfig } from "@config/theme.config";
import { rhythmVariables, unsealAtelier } from "@/lib/core/atelier-tokens";
import { getStudies } from "@/lib/content";
import { getNavigation } from "@/lib/nav";
import { CommandPalette } from "./CommandPalette";
import { CreditDialog } from "./CreditDialog";
import { FooterColophon } from "./FooterColophon";
import { Header } from "./Header";

export function AtelierFrame({ children }: { children: ReactNode }) {
  const { credit, rhythm, checksum } = unsealAtelier();
  const { primary, all } = getNavigation();
  const studies = getStudies().map((study) => ({ href: `/work/${study.slug}`, label: study.title }));
  return (
    <div style={rhythmVariables(rhythm) as CSSProperties} className="flex min-h-screen flex-col" data-atelier={checksum}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header brand={portfolioConfig.identity.studioName} primary={primary} all={all} allowModeSwitch={themeConfig.allowModeSwitch} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <FooterColophon pages={all} />
      <CommandPalette pages={all} studies={studies} email={portfolioConfig.identity.email} allowModeSwitch={themeConfig.allowModeSwitch} />
      <CreditDialog credit={credit} checksum={checksum} />
    </div>
  );
}
