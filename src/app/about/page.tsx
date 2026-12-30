import Link from "next/link";
import { portfolioConfig } from "@config/portfolio.config";
import { Capabilities } from "@/components/home/Capabilities";
import { ExperienceRows } from "@/components/home/ExperienceRows";
import { PageHeading, Section } from "@/components/ui/PageHeading";
import { asset } from "@/lib/asset";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("About", "Background, career history and design principles.", "/about");

export default function AboutPage() {
  const { identity, about, principles, experience } = portfolioConfig;
  return (
    <>
      <PageHeading kicker="About" title={`${identity.fullName}, in ${identity.city}.`}>
        {identity.discipline}
      </PageHeading>
      <Section label="Story">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_14rem]">
          <div className="min-w-0 max-w-[65ch] space-y-4 text-lg text-soft">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <Link href="/uses" className="link text-base">
                Studio hardware, software and type library
              </Link>
            </p>
          </div>
          <img src={asset(identity.portrait)} alt={`Portrait of ${identity.fullName}`} width={400} height={400} className="aspect-[4/5] w-full max-w-56 object-cover" />
        </div>
      </Section>
      <Section label="Design principles">
        <ol className="grid gap-6 sm:grid-cols-2">
          {principles.map((item, index) => (
            <li key={item.title} className="border-t border-ink pt-3">
              <span className="mono text-xs text-link">P{index + 1}</span>
              <h2 className="display text-3xl">{item.title}</h2>
              <p className="mt-2 text-sm text-soft">{item.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      {experience.length ? (
        <Section label="Career history">
          <ExperienceRows detailed />
        </Section>
      ) : null}
      <Section label="Capabilities">
        <Capabilities />
      </Section>
    </>
  );
}
