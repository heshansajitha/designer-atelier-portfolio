import Link from "next/link";
import { PageHeading } from "@/components/ui/PageHeading";

export default function NotFound() {
  return (
    <>
      <PageHeading kicker="404" title="This plate is not in the archive.">
        The page may have moved, or the section is switched off.
      </PageHeading>
      <div className="split pb-20">
        <span />
        <p>
          <Link href="/" className="btn btn-signal">
            Return home
          </Link>
        </p>
      </div>
    </>
  );
}
