import Link from "next/link";
import { portfolioConfig } from "@config/portfolio.config";
import { Capabilities } from "@/components/home/Capabilities";
import { ExperienceRows } from "@/components/home/ExperienceRows";
import { Hero } from "@/components/home/Hero";
import { ProcessStrip } from "@/components/home/ProcessStrip";
import { Section } from "@/components/ui/PageHeading";
import { CaseRow, toCard } from "@/components/work/CaseRow";
import { asset } from "@/lib/asset";
import { getStudies } from "@/lib/content";
import { getSections } from "@/lib/nav";

export default function HomePage() {
  const sections = getSections();
  const { brandArchive, experience, testimonials } = portfolioConfig;
  const featured = getStudies().filter((study) => study.featured);
  return (
    <>
      <Hero />
      {featured.length ? (
        <Section
          label="Featured case studies"
          note={
            <Link href="/work" className="link">
              All work
            </Link>
          }
          title="Product and brand, measured."
        >
          {featured.map((study) => (
            <CaseRow key={study.slug} study={toCard(study)} />
          ))}
        </Section>
      ) : null}
      <Section label="Craft and capabilities" title="What I bring to the table.">
        <Capabilities />
      </Section>
      {sections.archive ? (
        <Section
          label="Visual brand archive"
          note={
            <Link href="/brand-archive" className="link">
              Open the archive
            </Link>
          }
        >
          <ul className="grid grid-cols-2 items-end gap-3 md:grid-cols-3">
            {brandArchive.slice(0, 6).map((item) => (
              <li key={item.title} className="min-w-0">
                <Link href="/brand-archive" className="group block">
                  <span className="block overflow-hidden bg-mat">
                    <img src={asset(item.image)} alt={item.title} width={item.width} height={item.height} loading="lazy" className="h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]" />
                  </span>
                  <span className="mt-2 block text-sm font-semibold">{item.title}</span>
                  <span className="mono block text-[11px] text-muted">
                    {item.kind} · {item.year}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
      {experience.length ? (
        <Section label="Experience" title="Where the practice comes from.">
          <ExperienceRows />
        </Section>
      ) : null}
      {testimonials.length ? (
        <Section label="Client endorsements">
          {testimonials.map((item) => (
            <figure key={item.quote} className="mb-6 last:mb-0">
              <blockquote className="display max-w-3xl text-[clamp(1.7rem,3.5vw,2.6rem)] italic">“{item.quote}”</blockquote>
              <figcaption className="mono mt-3 text-xs text-muted">
                {item.name} · {item.title}
              </figcaption>
            </figure>
          ))}
        </Section>
      ) : null}
      {sections.process ? (
        <Section label="Method" title="Four steps, visible at each one.">
          <ProcessStrip />
        </Section>
      ) : null}
    </>
  );
}
