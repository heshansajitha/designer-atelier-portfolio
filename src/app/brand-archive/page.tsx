import { notFound } from "next/navigation";
import { portfolioConfig } from "@config/portfolio.config";
import { ArchiveGallery } from "@/components/archive/ArchiveGallery";
import { PageHeading } from "@/components/ui/PageHeading";
import { getSections } from "@/lib/nav";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Brand Archive", "Logos, identities, posters, packaging and icon systems.", "/brand-archive");

export default function BrandArchivePage() {
  if (!getSections().archive) notFound();
  return (
    <>
      <PageHeading kicker="Visual archive" title="Marks, plates and print.">
        Standalone identity work, shown at its original proportions.
      </PageHeading>
      <div className="shell border-t border-line py-10">
        <ArchiveGallery items={portfolioConfig.brandArchive} />
      </div>
    </>
  );
}
