import { portfolioConfig } from "@config/portfolio.config";
import { Emblem } from "../ui/Emblem";

export function Capabilities() {
  return (
    <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-4">
      {portfolioConfig.capabilities.map((group) => (
        <div key={group.group} className="min-w-0">
          <h3 className="border-b border-ink pb-2 text-sm font-bold">{group.group}</h3>
          <ul className="mt-2 space-y-1.5">
            {group.items.map((item) => (
              <li key={item.label} className="flex items-center gap-3 bg-mat px-3 py-2.5">
                <Emblem name={item.emblem} />
                <span className="mono min-w-0 text-xs">{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
