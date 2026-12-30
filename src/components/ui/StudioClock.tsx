"use client";

import { useSyncExternalStore } from "react";

const subscribe = (notify: () => void) => {
  const timer = window.setInterval(notify, 1000);
  return () => window.clearInterval(timer);
};

export function StudioClock({ timezone, city }: { timezone: string; city: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat("en-GB", { timeZone: timezone, hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(
        new Date(),
      ),
    () => "--:--:--",
  );
  return (
    <span className="mono text-xs text-muted">
      {city} {time}
    </span>
  );
}
