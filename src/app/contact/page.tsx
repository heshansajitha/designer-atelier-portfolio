import { portfolioConfig } from "@config/portfolio.config";
import { BriefBuilder } from "@/components/contact/BriefBuilder";
import { PageHeading } from "@/components/ui/PageHeading";
import { StudioClock } from "@/components/ui/StudioClock";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Contact", "Build a project brief and send it in under a minute.", "/contact");

export default function ContactPage() {
  const { identity, inquiry } = portfolioConfig;
  return (
    <>
      <PageHeading kicker="Project brief" title="Tell me what needs to work better.">
        <p>{identity.availability.label}.</p>
        <StudioClock timezone={identity.timezone} city={identity.city} />
      </PageHeading>
      <div className="shell border-t border-line py-10">
        <BriefBuilder inquiry={inquiry} email={identity.email} />
      </div>
    </>
  );
}
