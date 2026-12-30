import type { ReactNode } from "react";

export function PageHeading({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <header className="split pb-10 pt-12 sm:pt-20">
      <p className="rail-label">{kicker}</p>
      <div className="min-w-0">
        <h1 className="display text-[clamp(2.6rem,7vw,4.75rem)]">{title}</h1>
        {children ? <div className="mt-4 max-w-2xl text-lg text-soft">{children}</div> : null}
      </div>
    </header>
  );
}

export function Section({
  label,
  note,
  title,
  children,
}: {
  label: string;
  note?: ReactNode;
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className="split border-t border-line py-12 sm:py-16">
      <div className="min-w-0">
        <p className="rail-label">{label}</p>
        {note ? <div className="mt-2 text-sm text-muted">{note}</div> : null}
      </div>
      <div className="min-w-0">
        {title ? <h2 className="display mb-8 text-[clamp(2rem,4.5vw,3rem)]">{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}
