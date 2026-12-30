import Link from "next/link";
import { portfolioConfig } from "@config/portfolio.config";

export function ProcessStrip() {
  return (
    <>
      <ol className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {portfolioConfig.process.map((phase) => (
          <li key={phase.step} className="min-w-0 border-t border-ink pt-3">
            <span className="mono text-xs text-link">{phase.step}</span>
            <h3 className="display mt-1 text-3xl">{phase.title}</h3>
            <p className="mt-2 text-sm text-soft">{phase.summary}</p>
          </li>
        ))}
      </ol>
      <Link href="/process" className="link mt-6 inline-block">
        Deliverables for each phase
      </Link>
    </>
  );
}
