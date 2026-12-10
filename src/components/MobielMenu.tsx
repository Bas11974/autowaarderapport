"use client";

import Link from "next/link";
import { useState } from "react";

const LINKS: [string, string][] = [
  ["/#rapporten", "Rapporten"],
  ["/taxateurs/mtn", "Over ons"],
  ["/dagwaarde", "Dagwaarde per model"],
  ["/youngtimerregeling", "Youngtimerregeling"],
  ["/nieuws", "Nieuws"],
  ["/veelgestelde-vragen", "Veelgestelde vragen"],
  ["/portaal", "Voor professionals"],
];

export function MobielMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button type="button" aria-expanded={open} aria-controls="mobiel-menu" onClick={() => setOpen(!open)} className="rounded-md border border-line px-3 py-1.5 text-[0.95rem] font-medium">
        {open ? "Sluiten" : "Menu"}
      </button>
      {open && (
        <nav id="mobiel-menu" aria-label="Menu" className="absolute inset-x-0 top-full z-20 border-b border-line bg-white shadow-sm">
          <ul className="mx-auto max-w-6xl divide-y divide-mist px-5">
            {LINKS.map(([href, label]) => (
              <li key={href}><Link href={href} onClick={() => setOpen(false)} className="block py-3 text-lg">{label}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
