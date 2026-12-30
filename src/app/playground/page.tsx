import { notFound } from "next/navigation";
import { portfolioConfig } from "@config/portfolio.config";
import { ContrastLab } from "@/components/lab/ContrastLab";
import { MotionLab } from "@/components/lab/MotionLab";
import { ScaleLab } from "@/components/lab/ScaleLab";
import { PageHeading, Section } from "@/components/ui/PageHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Playground", "Test contrast pairs, type scales and motion curves.", "/playground");

export default function PlaygroundPage() {
  if (!portfolioConfig.sections.enablePlayground) notFound();
  return (
    <>
      <PageHeading kicker="Craft lab" title="Test the system, not the surface.">
        Three small instruments I use while designing. Everything runs in your browser.
      </PageHeading>
      <Section label="01 Contrast" note="WCAG 2.x relative luminance.">
        <ContrastLab />
      </Section>
      <Section label="02 Type scale">
        <ScaleLab />
      </Section>
      <Section label="03 Motion and elevation">
        <MotionLab />
      </Section>
    </>
  );
}
