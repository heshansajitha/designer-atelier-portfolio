import { PageHeading } from "@/components/ui/PageHeading";
import { toCard } from "@/components/work/CaseRow";
import { WorkDirectory } from "@/components/work/WorkDirectory";
import { getStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Work", "Product, brand, design system and redesign case studies.", "/work");

export default function WorkPage() {
  return (
    <>
      <PageHeading kicker="Case studies" title="Work, with the reasoning attached.">
        Each study records the problem, the decision and what changed.
      </PageHeading>
      <WorkDirectory studies={getStudies().map(toCard)} />
    </>
  );
}
