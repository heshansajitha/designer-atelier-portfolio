import { portfolioConfig } from "@config/portfolio.config";
import { PageHeading, Section } from "@/components/ui/PageHeading";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Uses", "Design hardware, calibration, software, plugins and fonts.", "/uses");

export default function UsesPage() {
  return (
    <>
      <PageHeading kicker="/uses" title="The studio bench.">
        Hardware, calibration, software and the type I reach for.
      </PageHeading>
      {portfolioConfig.uses.map((group) => (
        <Section key={group.group} label={group.group}>
          <dl>
            {group.items.map((item) => (
              <div key={item.name} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-line py-3">
                <dt className="font-bold">{item.name}</dt>
                <dd className="mono text-xs text-muted">{item.note}</dd>
              </div>
            ))}
          </dl>
        </Section>
      ))}
    </>
  );
}
