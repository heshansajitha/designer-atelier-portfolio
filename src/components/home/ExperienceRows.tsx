import { portfolioConfig } from "@config/portfolio.config";

export function ExperienceRows({ detailed = false }: { detailed?: boolean }) {
  return (
    <div>
      {portfolioConfig.experience.map((entry) => (
        <article key={entry.period} className="grid gap-x-6 gap-y-1 border-t border-line py-4 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.3fr)]">
          <p className="mono text-xs text-muted">{entry.period}</p>
          <h3 className="min-w-0 font-bold">
            {entry.role} <span className="font-normal text-muted">@ {entry.studio}</span>
          </h3>
          <div className="min-w-0 text-sm text-soft">
            <p>{entry.scope}</p>
            {detailed ? (
              <ul className="mt-2 list-[square] pl-4">
                {entry.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
