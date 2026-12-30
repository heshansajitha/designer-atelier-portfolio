import Link from "next/link";
import { renderBody, type Study } from "@/lib/content";
import { PageHeading, Section } from "../ui/PageHeading";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { CritiqueCanvas } from "./CritiqueCanvas";
import { DesignDNA } from "./DesignDNA";
import { PlateGallery, type Plate } from "./Lightbox";
import { ViewportStage } from "./ViewportStage";

function platesFor(study: Study): Plate[] {
  const candidates: [string | undefined, string, number, number][] = [
    [study.cover, "desktop interface", 1280, 800],
    [study.mobile, "mobile interface", 780, 1688],
    [study.beforeImage, "before redesign", 1280, 800],
    [study.afterImage, "after redesign", 1280, 800],
  ];
  const own = candidates.flatMap(([src, label, width, height]) =>
    src ? [{ src, alt: `${study.title}: ${label}`, width, height }] : [],
  );
  const seen = new Set<string>();
  return [...own, ...study.gallery].filter((plate) => !seen.has(plate.src) && seen.add(plate.src));
}

export async function CaseStudyView({ study, next }: { study: Study; next: Study }) {
  const { html } = await renderBody(study.body);
  return (
    <>
      <PageHeading kicker={study.categories.join(" / ")} title={study.title}>
        <p>{study.summary}</p>
      </PageHeading>
      <div className="split pb-10">
        <dl className="grid grid-cols-2 content-start gap-3 text-sm lg:grid-cols-1">
          {[
            ["Client", study.client],
            ["Year", study.year],
            ["Role", study.role],
          ]
            .filter(([, value]) => value)
            .map(([term, value]) => (
              <div key={term}>
                <dt className="rail-label">{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          {study.impactMetric ? (
            <div className="col-span-2 lg:col-span-1">
              <dt className="rail-label">Outcome</dt>
              <dd className="mt-1">
                <span className="hl font-semibold">{study.impactMetric}</span>
              </dd>
            </div>
          ) : null}
          {study.externalUrl ? (
            <div>
              <dt className="rail-label">Live</dt>
              <dd>
                <a className="link" href={study.externalUrl} target="_blank" rel="noreferrer">
                  Visit site
                </a>
              </dd>
            </div>
          ) : null}
        </dl>
        <ViewportStage desktop={study.cover} mobile={study.mobile} title={study.title} />
      </div>
      {study.beforeImage && study.afterImage ? (
        <Section label="Before / After" note="Drag, swipe or use the arrow keys.">
          <BeforeAfterSlider before={study.beforeImage} after={study.afterImage} title={study.title} />
        </Section>
      ) : null}
      {html ? (
        <Section label="Case notes">
          <div className="prose-atelier" dangerouslySetInnerHTML={{ __html: html }} />
        </Section>
      ) : null}
      {study.hotspots.length ? (
        <Section label="Annotated critique" note={`${study.hotspots.length} decisions`}>
          <CritiqueCanvas image={study.critiqueImage ?? study.cover} title={study.title} hotspots={study.hotspots} />
        </Section>
      ) : null}
      {study.palette.length || study.typography || study.spacing.length ? (
        <Section label="Design DNA" note="Select a swatch to copy its hex value.">
          <DesignDNA palette={study.palette} typography={study.typography} spacing={study.spacing} />
        </Section>
      ) : null}
      <Section label="Inspection plates" note="Open any plate to zoom. Esc closes, arrows move.">
        <PlateGallery plates={platesFor(study)} />
      </Section>
      <Section label="Next study">
        <Link href={`/work/${next.slug}`} className="display text-[clamp(2rem,5vw,3.2rem)] hover:text-link">
          {next.title}
        </Link>
      </Section>
    </>
  );
}
