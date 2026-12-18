"use client";

import { useEffect, useState } from "react";
import { BTW_STANDAARD, type BtwWeergave } from "@/lib/tarieven";

const SLEUTEL = "btw";

/** Zet vóór de eerste weergave de eerder gekozen btw-weergave op <html>, zodat er niets verspringt. */
export const btwScript = `try{var v=localStorage.getItem("${SLEUTEL}");if(v==="incl"||v==="excl")document.documentElement.dataset.btw=v}catch(e){}`;

export function BtwSchakelaar({ className = "", donker = false }: { className?: string; donker?: boolean }) {
  const [keuze, setKeuze] = useState<BtwWeergave>(BTW_STANDAARD);

  useEffect(() => {
    const huidig = document.documentElement.dataset.btw;
    if (huidig === "incl" || huidig === "excl") setKeuze(huidig);
    const bijwerken = (e: Event) => setKeuze((e as CustomEvent<BtwWeergave>).detail);
    window.addEventListener("btw-weergave", bijwerken);
    return () => window.removeEventListener("btw-weergave", bijwerken);
  }, []);

  function kies(v: BtwWeergave) {
    document.documentElement.dataset.btw = v;
    try {
      localStorage.setItem(SLEUTEL, v);
    } catch {}
    window.dispatchEvent(new CustomEvent("btw-weergave", { detail: v }));
  }

  const knop = (v: BtwWeergave, tekst: string) => {
    const actief = keuze === v;
    return (
      <button
        type="button"
        aria-pressed={actief}
        onClick={() => kies(v)}
        className={`whitespace-nowrap rounded px-3 py-1 text-sm font-semibold transition-colors ${
          actief
            ? donker
              ? "bg-plate text-ink"
              : "bg-ink text-white"
            : donker
              ? "text-mist/80 hover:text-white"
              : "text-ink-soft hover:text-ink"
        }`}
      >
        {tekst}
      </button>
    );
  };

  return (
    <div
      role="group"
      aria-label="Prijzen tonen"
      className={`inline-flex items-center gap-1 rounded-md p-1 ${donker ? "bg-white/10" : "border border-line bg-white"} ${className}`}
    >
      {knop("excl", "Exclusief btw")}
      {knop("incl", "Inclusief btw")}
    </div>
  );
}
