"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { faBars, faMagnifyingGlass, faXmark } from "@fortawesome/free-solid-svg-icons";
import type { NavItem } from "@/lib/nav";
import { asset } from "@/lib/asset";
import { Dialog } from "../ui/Dialog";
import { Icon } from "../ui/Icon";
import { ThemeToggle } from "./ThemeToggle";

export function Header({
  brand,
  primary,
  all,
  allowModeSwitch,
}: {
  brand: string;
  primary: NavItem[];
  all: NavItem[];
  allowModeSwitch: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header data-chrome className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="shell flex h-[var(--header-h)] items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <img src={asset("/logo.png")} alt="" width={28} height={28} />
          <span className="display truncate text-xl">{brand}</span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {primary.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link" aria-current={active(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center">
          <button type="button" className="icon-btn !w-auto gap-1.5 px-2" onClick={() => window.dispatchEvent(new Event("atelier:palette"))} aria-label="Open command palette">
            <Icon icon={faMagnifyingGlass} />
            <span className="mono hidden text-xs sm:inline">⌘K</span>
          </button>
          {allowModeSwitch ? <ThemeToggle /> : null}
          <button type="button" className="icon-btn lg:!hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <Icon icon={faBars} />
          </button>
        </div>
      </div>
      <Dialog open={open} onClose={() => setOpen(false)} label="Menu" className="drawer">
        <div className="flex h-[var(--header-h)] items-center justify-between border-b border-line px-5">
          <span className="rail-label">Index</span>
          <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close menu">
            <Icon icon={faXmark} />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex flex-col items-start gap-2 p-5">
          {all.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link display !text-3xl" aria-current={active(item.href) ? "page" : undefined} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
      </Dialog>
    </header>
  );
}
