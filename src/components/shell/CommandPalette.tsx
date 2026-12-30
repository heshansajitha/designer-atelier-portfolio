"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type KeyboardEvent } from "react";
import type { NavItem } from "@/lib/nav";
import { Dialog } from "../ui/Dialog";
import { toggleMode } from "./ThemeToggle";

type Command = { label: string; group: string; run: () => void };

export function CommandPalette({
  pages,
  studies,
  email,
  allowModeSwitch,
}: {
  pages: NavItem[];
  studies: NavItem[];
  email: string;
  allowModeSwitch: boolean;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const show = () => {
      setQuery("");
      setIndex(0);
      setOpen(true);
    };
    const keys = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        show();
      }
    };
    window.addEventListener("keydown", keys);
    window.addEventListener("atelier:palette", show);
    return () => {
      window.removeEventListener("keydown", keys);
      window.removeEventListener("atelier:palette", show);
    };
  }, []);

  const commands: Command[] = [
    ...pages.map((page) => ({ label: page.label, group: "Page", run: () => router.push(page.href) })),
    ...studies.map((study) => ({ label: study.label, group: "Case study", run: () => router.push(study.href) })),
    { label: "Copy email address", group: "Action", run: () => void navigator.clipboard?.writeText(email) },
    ...(allowModeSwitch ? [{ label: "Toggle light or dark room", group: "Action", run: toggleMode }] : []),
    { label: "Template Credits & Source", group: "Action", run: () => window.dispatchEvent(new Event("atelier:credits")) },
  ];
  const results = commands.filter((command) => `${command.label} ${command.group}`.toLowerCase().includes(query.toLowerCase()));

  const choose = (command: Command) => {
    setOpen(false);
    window.setTimeout(command.run, 0);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setIndex((current) => (current + step + results.length) % Math.max(results.length, 1));
    }
    if (event.key === "Enter" && results[index]) {
      event.preventDefault();
      choose(results[index]);
    }
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)} label="Command palette" className="palette" onKeyDown={onKeyDown}>
      <input
        autoFocus
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setIndex(0);
        }}
        placeholder="Jump to a page, study or action"
        aria-label="Search commands"
        className="w-full border-b border-line bg-transparent px-4 py-4 outline-none"
      />
      <ul className="max-h-[50vh] overflow-y-auto p-2">
        {results.map((command, position) => (
          <li key={`${command.group}-${command.label}`}>
            <button
              type="button"
              className={`flex w-full flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-left ${position === index ? "bg-signal text-signal-ink" : ""}`}
              onMouseMove={() => setIndex(position)}
              onClick={() => choose(command)}
            >
              <span>{command.label}</span>
              <span className="mono text-[11px] uppercase opacity-70">{command.group}</span>
            </button>
          </li>
        ))}
        {!results.length ? <li className="px-3 py-6 text-muted">No matches.</li> : null}
      </ul>
    </Dialog>
  );
}
