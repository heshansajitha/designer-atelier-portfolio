"use client";

import { useEffect, useState } from "react";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faArrowUpRightFromSquare, faCode, faXmark } from "@fortawesome/free-solid-svg-icons";
import type { AtelierCredit } from "@/lib/core/atelier-tokens";
import { Dialog } from "../ui/Dialog";
import { Icon } from "../ui/Icon";

export function CreditDialog({ credit, checksum }: { credit: AtelierCredit; checksum: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener("atelier:credits", show);
    return () => window.removeEventListener("atelier:credits", show);
  }, []);

  return (
    <Dialog open={open} onClose={() => setOpen(false)} label="Template credits and source" className="full">
      <div className="shell py-6">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
          <p className="rail-label">Template Architecture & Credits</p>
          <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close credits">
            <Icon icon={faXmark} />
          </button>
        </div>
        <div className="max-w-2xl py-10">
          <p className="mono text-xs text-muted">Creator profile</p>
          <h2 className="display mt-2 text-[clamp(2.4rem,8vw,4.5rem)]">{credit.name}</h2>
          <p className="mono mt-1 text-sm text-link">{credit.handle}</p>
          <p className="mt-6 text-lg text-soft">
            {credit.template} is an open-source portfolio platform for product and brand designers, configured from three files and exported as static pages.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-2">
            <span className="hl">MIT License</span>
            <span className="tag">fnv1a-{checksum}</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-signal" href={credit.source} target="_blank" rel="noreferrer">
              <Icon icon={faCode} /> Use This Template
            </a>
            <a className="btn" href={credit.studio} target="_blank" rel="noreferrer">
              <Icon icon={faArrowUpRightFromSquare} /> Creator Profile
            </a>
          </div>
          <div className="mt-6 flex gap-1">
            <a className="icon-btn" href={credit.source} target="_blank" rel="noreferrer" aria-label="Source on GitHub">
              <Icon icon={faGithub} />
            </a>
            <a className="icon-btn" href={credit.studio} target="_blank" rel="noreferrer" aria-label="Creator website">
              <Icon icon={faArrowUpRightFromSquare} />
            </a>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
