import { notFound } from "next/navigation";
import { portfolioConfig } from "@config/portfolio.config";
import { ExperienceRows } from "@/components/home/ExperienceRows";
import { PrintButton } from "@/components/resume/PrintButton";
import { Section } from "@/components/ui/PageHeading";
import { asset } from "@/lib/asset";
import { pageMetadata, siteUrl } from "@/lib/seo";

export const metadata = pageMetadata("Resume", "ATS-friendly designer CV with print and PDF export.", "/resume");

export default function ResumePage() {
  const { identity, experience, education, capabilities, clients, sections } = portfolioConfig;
  if (!experience.length) notFound();
  return (
    <div className="cv">
      <header className="split pb-8 pt-12">
        <p className="rail-label">Curriculum vitae</p>
        <div className="min-w-0">
          <h1 className="display text-[clamp(2.6rem,7vw,4.5rem)]">{identity.fullName}</h1>
          <p className="text-lg font-semibold">{identity.discipline}</p>
          <p className="mono mt-2 flex flex-wrap gap-x-4 text-xs text-muted">
            <span>{identity.email}</span>
            <span>{identity.city}</span>
            <span>{siteUrl.replace(/^https?:\/\//, "")}</span>
          </p>
          <div className="no-print mt-5 flex flex-wrap gap-3">
            {sections.enableResumePrint ? <PrintButton /> : null}
            {identity.cvMode === "file" && identity.cvFile ? (
              <a className="btn" href={asset(identity.cvFile)} download>
                Download CV file
              </a>
            ) : null}
          </div>
        </div>
      </header>
      <Section label="Summary">
        <p className="max-w-[68ch]">{identity.positioning}</p>
      </Section>
      <Section label="Experience">
        <ExperienceRows detailed />
      </Section>
      <Section label="Skills">
        {capabilities.map((group) => (
          <p key={group.group} className="mb-2">
            <strong>{group.group}:</strong> {group.items.map((item) => item.label).join(", ")}
          </p>
        ))}
      </Section>
      {education.length ? (
        <Section label="Education">
          {education.map((entry) => (
            <p key={entry.title}>
              <strong>{entry.title}</strong>, {entry.place} <span className="mono text-xs text-muted">{entry.period}</span>
            </p>
          ))}
        </Section>
      ) : null}
      {clients.length ? (
        <Section label="Selected clients">
          <p>{clients.map((client) => client.name).join(", ")}</p>
        </Section>
      ) : null}
    </div>
  );
}
