"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export type NavItem = { href: string; label: string; icoon: keyof typeof ICONEN; teller?: number; groep?: "instellingen" };

const pad = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0" aria-hidden>
    <path d={d} />
  </svg>
);
const ICONEN = {
  huis: pad("M3 11.5 12 4l9 7.5M5 10v10h5v-6h4v6h5V10"),
  aanvragen: pad("M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"),
  contacten: pad("M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-3.5 3-6 7-6s7 2.5 7 6M17 11a3 3 0 1 0 0-6M19 15c2 .6 3 2.6 3 5"),
  professionals: pad("M4 7h16v13H4zM9 7V4h6v3M4 12h16"),
  waardes: pad("M4 19V5M4 19h16M8 15l3-4 3 2 4-6"),
  info: pad("M4 5h16v14H4zM8 9h8M8 13h8M8 17h5"),
  mail: pad("M3 6h18v12H3zM3 7l9 6 9-6"),
  prullenbak: pad("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"),
  gebruikers: pad("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5"),
};

export function BeheerNav({ items, naam, uitloggen }: { items: NavItem[]; naam: string; uitloggen: () => Promise<void> }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const actief = (href: string) => (href === "/beheer" ? pathname === "/beheer" : pathname.startsWith(href));
  const link = (i: NavItem) => (
    <Link
      key={i.href}
      href={i.href}
      onClick={() => setOpen(false)}
      aria-current={actief(i.href) ? "page" : undefined}
      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${actief(i.href) ? "border border-line bg-white font-semibold text-eu shadow-sm" : "text-ink hover:bg-white/70"}`}
    >
      {ICONEN[i.icoon]}
      <span className="flex-1">{i.label}</span>
      {!!i.teller && <span className="rounded-md border border-plate-deep/60 bg-plate/30 px-2 text-sm font-semibold">{i.teller}</span>}
    </Link>
  );
  const hoofd = items.filter((i) => !i.groep);
  const inst = items.filter((i) => i.groep === "instellingen");
  return (
    <>
      <button type="button" onClick={() => setOpen((o) => !o)} className="m-3 rounded-md border border-line bg-white px-3 py-2 font-semibold lg:hidden" aria-expanded={open}>
        ☰ Beheermenu
      </button>
      <aside className={`${open ? "block" : "hidden"} w-full shrink-0 border-r border-line bg-mist/50 px-3 py-5 lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:overflow-y-auto`}>
        <div className="mb-6 flex items-center gap-3 px-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-ink text-sm font-bold text-plate">AW</span>
          <span className="font-display text-sm font-bold leading-tight">AutoWaarde&shy;Rapport<span className="block font-body text-xs font-normal text-ink-soft">Beheer</span></span>
        </div>
        <nav aria-label="Beheer" className="space-y-1">
          {hoofd.map(link)}
          {inst.length > 0 && (
            <>
              <p className="px-3 pb-1 pt-6 text-sm text-ink-soft">Instellingen</p>
              {inst.map(link)}
            </>
          )}
        </nav>
        <div className="mt-8 border-t border-line px-3 pt-4 text-sm">
          <p className="truncate text-ink-soft">{naam}</p>
          <Link href="/beheer/profiel" onClick={() => setOpen(false)} className="mt-1 block text-eu underline underline-offset-4">
            Mijn profiel
          </Link>
          <form action={uitloggen}>
            <button type="submit" className="mt-1 text-eu underline underline-offset-4">
              Uitloggen
            </button>
          </form>
        </div>
      </aside>
    </>
  );
}
