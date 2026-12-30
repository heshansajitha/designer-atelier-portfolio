import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/noto-sans-sinhala";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "./globals.css";
import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { themeConfig } from "@config/theme.config";
import { AtelierFrame } from "@/components/shell/AtelierFrame";
import { unsealAtelier } from "@/lib/core/atelier-tokens";
import { rootMetadata, structuredData } from "@/lib/seo";
import { themeBootScript, themeStyles } from "@/lib/theme";

const fonts = {
  "--font-display": "'Instrument Serif', 'Noto Sans Sinhala Variable', Georgia, serif",
  "--font-sans": "'Plus Jakarta Sans Variable', 'Noto Sans Sinhala Variable', system-ui, sans-serif",
  "--font-mono": "'JetBrains Mono Variable', 'Noto Sans Sinhala Variable', ui-monospace, monospace",
} as CSSProperties;

export function generateMetadata(): Metadata {
  const { credit, checksum } = unsealAtelier();
  return {
    ...rootMetadata(),
    generator: `${credit.template} by ${credit.name}`,
    other: { "atelier-credit": `${credit.handle}; ${credit.source}; fnv1a-${checksum}` },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme={themeConfig.defaultMode} style={fonts} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript() }} />
        <style dangerouslySetInnerHTML={{ __html: themeStyles() }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData() }} />
      </head>
      <body>
        <AtelierFrame>{children}</AtelierFrame>
      </body>
    </html>
  );
}
