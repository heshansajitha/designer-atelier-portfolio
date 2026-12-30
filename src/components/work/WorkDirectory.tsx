"use client";

import { useState } from "react";
import { CaseRow, type StudyCard } from "./CaseRow";

const filters = ["All", "Product UX", "Brand Identity", "Design Systems", "Redesigns"] as const;

export function WorkDirectory({ studies }: { studies: StudyCard[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = studies.filter((study) => filter === "All" || study.categories.includes(filter));
  return (
    <div className="shell">
      <div className="split border-t border-line py-5">
        <p className="rail-label">
          Filter · <span className="mono">{visible.length}</span>
        </p>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter case studies">
          {filters.map((item) => (
            <button key={item} type="button" className="chip" aria-pressed={filter === item} onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="border-t border-line py-10">
        {visible.map((study, index) => (
          <CaseRow key={study.slug} study={study} flip={index % 2 === 1} />
        ))}
        {!visible.length ? <p className="text-muted">No case studies in this category yet.</p> : null}
      </div>
    </div>
  );
}
