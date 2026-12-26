"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { logGeopendActie } from "@/app/beheer/acties";
import type { LogRegel } from "@/lib/dossier-log";

const SLEUTEL = "awr_logboek";
const EVENT = "awr-logboek";
const lees = () => {
  try {
    return localStorage.getItem(SLEUTEL) !== "dicht";
  } catch {
    return true;
  }
};
const volg = (f: () => void) => {
  window.addEventListener(EVENT, f);
  return () => window.removeEventListener(EVENT, f);
};
const moment = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });

const KLEUR: Partial<Record<LogRegel["soort"], string>> = {
  ondertekend: "bg-ok", rapport_mail: "bg-ok", betaald: "bg-ok", factuur: "bg-eu", betaalverzoek: "bg-eu", mail: "bg-eu", vraag: "bg-amber-500", prullenbak: "bg-red-700", status: "bg-amber-500",
};

/** Dossier met rechts het interne logboek. De keuze tonen of verbergen wordt per browser onthouden. */
export function MetLogboek({ dossierId, regels, actief, children }: { dossierId: string; regels: LogRegel[]; actief: boolean; children: ReactNode }) {
  const open = useSyncExternalStore(volg, lees, () => true);
  // Pas loggen als de pagina echt bekeken wordt, niet bij het vooraf laden van een link.
  useEffect(() => {
    void logGeopendActie(dossierId).catch(() => {});
  }, [dossierId]);
  const wissel = () => {
    try {
      localStorage.setItem(SLEUTEL, open ? "dicht" : "open");
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  };
  return (
    <div className={`mx-auto px-5 pt-12 ${open ? "max-w-[92rem]" : "max-w-6xl"}`}>
      <div className="mb-2 flex justify-end">
        <button type="button" onClick={wissel} aria-expanded={open} aria-controls="logboek" className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-semibold hover:bg-mist">
          {open ? "Logboek verbergen" : "Logboek tonen"}
        </button>
      </div>
      <div className={open ? "grid gap-8 xl:grid-cols-[minmax(0,1fr)_18rem]" : ""}>
        <div className="min-w-0">{children}</div>
        {open && (
          <aside id="logboek" aria-label="Logboek" className="xl:sticky xl:top-4 xl:max-h-[calc(100vh-2rem)] xl:self-start xl:overflow-y-auto">
            <div className="rounded-lg border border-line bg-white px-4 py-4">
              <h2 className="font-display text-lg font-bold">Logboek</h2>
              <p className="text-xs text-ink-soft">Alleen intern zichtbaar</p>
              {!actief && <p className="mt-2 rounded bg-plate/25 px-2 py-1.5 text-xs">Nog niet actief. Voer 020_dossier_log.sql uit in Supabase. Hieronder staat wat uit het dossier zelf bekend is.</p>}
              <ol className="mt-3 space-y-3">
                {regels.map((r, i) => (
                  <li key={`${r.op}-${i}`} className="relative border-l border-line pl-3 text-sm">
                    <span aria-hidden className={`absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full ${KLEUR[r.soort] ?? "bg-ink-soft"}`} />
                    <p className="break-words leading-snug">{r.tekst}</p>
                    {r.link && (
                      <a href={r.link} target="_blank" rel="noopener" className="text-eu underline underline-offset-2">
                        Bekijk het rapport
                      </a>
                    )}
                    <p className="mt-0.5 text-xs text-ink-soft">
                      {moment.format(new Date(r.op))} · {r.wie}
                      {r.afgeleid && " · uit dossiergegevens"}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
