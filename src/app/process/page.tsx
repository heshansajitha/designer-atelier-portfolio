import { notFound } from "next/navigation";
import { portfolioConfig } from "@config/portfolio.config";
import { PageHeading, Section } from "@/components/ui/PageHeading";
import { getSections } from "@/lib/nav";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Process", "A four-phase design workflow with deliverables for each phase.", "/process");

export default function ProcessPage() {
  if (!getSections().process) notFound();
  return (
    <>
      <PageHeading kicker="Method" title="Discover, structure, craft, ship.">
        You see something tangible at the end of every phase.
      </PageHeading>
      {portfolioConfig.process.map((phase) => (
        <Section key={phase.step} label={`Phase ${phase.step}`} note={<span className="mono">{phase.duration}</span>} title={phase.title}>
          <p className="max-w-2xl text-lg text-soft">{phase.summary}</p>
          <h3 className="rail-label mt-6">Deliverables</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {phase.deliverables.map((item) => (
              <li key={item} className="tag">
                {item}
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
