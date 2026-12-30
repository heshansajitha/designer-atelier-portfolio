import Link from "next/link";
import { faArrowRight, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import type { Study } from "@/lib/content";
import { asset } from "@/lib/asset";
import { Icon } from "../ui/Icon";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { Swatches } from "./DesignDNA";
import { ViewportStage } from "./ViewportStage";

export type StudyCard = Omit<Study, "body" | "hotspots" | "gallery" | "spacing">;

export function toCard({ body, hotspots, gallery, spacing, ...card }: Study): StudyCard {
  void [body, hotspots, gallery, spacing];
  return card;
}

export function CaseRow({ study, flip = false }: { study: StudyCard; flip?: boolean }) {
  return (
    <article className="grid min-w-0 gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 lg:grid-cols-12">
      <div className={`min-w-0 lg:col-span-4 ${flip ? "lg:order-2" : ""}`}>
        <p className="mono flex flex-wrap gap-x-2 text-xs text-muted">
          {[study.client, study.year, study.role].filter(Boolean).map((part) => (
            <span key={part}>{part}</span>
          ))}
        </p>
        <h3 className="display mt-2 text-[clamp(1.75rem,3vw,2.3rem)]">
          <Link href={`/work/${study.slug}`} className="hover:text-link">
            {study.title}
          </Link>
        </h3>
        <p className="mt-3 text-soft">{study.summary}</p>
        {study.impactMetric ? (
          <p className="mt-4">
            <span className="hl font-semibold">{study.impactMetric}</span>
          </p>
        ) : null}
        <p className="mt-4 flex flex-wrap gap-1.5">
          {study.categories.map((category) => (
            <span key={category} className="tag">
              {category}
            </span>
          ))}
        </p>
        {study.palette.length ? (
          <div className="mt-5">
            <Swatches palette={study.palette} />
          </div>
        ) : null}
        <p className="mt-6 flex flex-wrap gap-4">
          <Link href={`/work/${study.slug}`} className="link font-semibold">
            Inspect Case Study <Icon icon={faArrowRight} />
          </Link>
          {study.externalUrl ? (
            <a href={study.externalUrl} target="_blank" rel="noreferrer" className="link">
              {study.favicon ? <img src={asset(study.favicon)} alt="" width={16} height={16} className="mr-1 inline" /> : null}
              Visit live <Icon icon={faArrowUpRightFromSquare} />
            </a>
          ) : null}
        </p>
      </div>
      <div className={`min-w-0 lg:col-span-8 ${flip ? "lg:order-1" : ""}`}>
        {study.showcase === "compare" && study.beforeImage && study.afterImage ? (
          <BeforeAfterSlider before={study.beforeImage} after={study.afterImage} title={study.title} />
        ) : (
          <ViewportStage desktop={study.cover} mobile={study.mobile} title={study.title} />
        )}
      </div>
    </article>
  );
}
