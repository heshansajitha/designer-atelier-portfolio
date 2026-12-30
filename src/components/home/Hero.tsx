import { faCalendarCheck } from "@fortawesome/free-solid-svg-icons";
import { portfolioConfig } from "@config/portfolio.config";
import { asset } from "@/lib/asset";
import { CopyButton } from "../ui/CopyButton";
import { Icon } from "../ui/Icon";
import { SocialLinks } from "../ui/SocialLinks";
import { StudioClock } from "../ui/StudioClock";

export function Hero() {
  const { identity, clients } = portfolioConfig;
  const booking = identity.bookingUrl || `mailto:${identity.email}?subject=${encodeURIComponent("Discovery call")}`;
  return (
    <section className="shell grid gap-10 pb-14 pt-10 sm:pt-16 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <svg width="10" height="10" aria-hidden="true">
              <circle cx="5" cy="5" r="5" fill={identity.availability.open ? "#16a34a" : "var(--muted)"} />
            </svg>
            {identity.availability.label}
          </span>
          <StudioClock timezone={identity.timezone} city={identity.city} />
        </div>
        <h1 className="display mt-6 text-[clamp(3rem,8.4vw,6.4rem)]">
          {identity.manifesto.lead} <em className="text-link">{identity.manifesto.accent}</em> {identity.manifesto.tail}
        </h1>
        <p className="mt-6 max-w-xl text-lg text-soft">{identity.positioning}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <CopyButton value={identity.email} label="Copy Email" />
          <a className="btn btn-signal" href={booking}>
            <Icon icon={faCalendarCheck} /> Book Discovery Call
          </a>
        </div>
        <div className="mt-5">
          <SocialLinks />
        </div>
      </div>
      <div className="min-w-0 lg:col-span-4">
        <figure className="grid grid-cols-[96px_minmax(0,1fr)] items-end gap-4 lg:block">
          <img src={asset(identity.portrait)} alt={`Portrait of ${identity.fullName}`} width={400} height={400} fetchPriority="high" className="aspect-square w-full" />
          <figcaption className="flex flex-wrap items-baseline justify-between gap-1 lg:mt-2">
            <span className="font-bold">{identity.fullName}</span>
            <span className="mono text-xs text-muted">{identity.discipline}</span>
          </figcaption>
        </figure>
        {clients.length ? (
          <div className="mt-6 border-t border-line pt-4">
            <h2 className="rail-label">Selected clients</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-4">
              {clients.map((client) => (
                <li key={client.name} className="min-w-0 border-b border-line py-2">
                  <span className="block text-sm font-semibold">{client.name}</span>
                  <span className="mono block text-[11px] text-muted">{client.sector}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
