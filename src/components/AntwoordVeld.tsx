"use client";

import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";
import { wijzigAntwoordActie } from "@/app/acties";
import { EenheidKeuze } from "@/components/EenheidKeuze";
import { tellerTekst, type Eenheid } from "@/lib/tellerstand";

const invoer = "w-full rounded-md border border-line bg-white px-3 py-2 text-base";

/** Eén antwoord van de klant, met een potlood om het als taxateur aan te passen of aan te vullen. */
export function AntwoordVeld({
  dossierId,
  veld,
  label,
  waarde,
  soort = "tekst",
  opties,
  origineel,
  eenheid,
}: {
  dossierId: string;
  veld: string;
  label: string;
  waarde?: string | null;
  soort?: "tekst" | "getal" | "lang" | "keuze";
  opties?: string[];
  origineel?: string;
  /** Bij een tellerstand: de huidige eenheid. Dan kan de taxateur kilometer of mijl kiezen. */
  eenheid?: string;
}) {
  const [bewerk, setBewerk] = useState(false);
  const [tekst, setTekst] = useState(waarde ?? "");
  const [eenheidNu, setEenheidNu] = useState<Eenheid>(eenheid === "mijl" ? "mijl" : "km");
  const metEenheid = eenheid !== undefined;
  const [fout, setFout] = useState<string | null>(null);
  const [bezig, start] = useTransition();
  const router = useRouter();
  const invoerId = useId();

  function opslaan() {
    setFout(null);
    start(async () => {
      const r = await wijzigAntwoordActie(dossierId, veld, tekst);
      if (r.status !== "fout" && metEenheid && eenheidNu !== (eenheid === "mijl" ? "mijl" : "km")) {
        const e = await wijzigAntwoordActie(dossierId, `${veld}_eenheid`, eenheidNu);
        if (e.status === "fout") r.status = "fout";
      }
      if (r.status === "fout") {
        setFout(r.melding ?? "Opslaan is niet gelukt.");
        return;
      }
      setBewerk(false);
      router.refresh();
    });
  }

  if (!bewerk)
    return (
      <div className="group flex items-start justify-between gap-3">
        <div className="min-w-0">
          <dt className="text-sm text-ink-soft">{label}</dt>
          <dd className="whitespace-pre-line break-words">
            {waarde ? (metEenheid && /^\d+$/.test(waarde) ? tellerTekst(Number(waarde), eenheid) : waarde) : <span className="text-ink-soft">Niet ingevuld</span>}
          </dd>
          {origineel !== undefined && (
            <p className="mt-0.5 text-sm text-ink-soft">
              Aangepast door de taxateur. De klant had: {origineel ? `"${origineel}"` : "niets ingevuld"}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            setTekst(waarde ?? "");
            setBewerk(true);
          }}
          className="shrink-0 rounded-md p-1.5 text-ink-soft hover:bg-mist hover:text-ink"
          aria-label={`${label} bewerken`}
          title="Bewerken"
        >
          <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M13.5 3.5l3 3L7 16H4v-3l9.5-9.5z" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    );

  return (
    <div>
      <label htmlFor={invoerId} className="text-sm text-ink-soft">
        {label}
      </label>
      {soort === "keuze" && opties ? (
        <select id={invoerId} value={tekst} onChange={(e) => setTekst(e.target.value)} className={`${invoer} mt-1`} autoFocus>
          <option value="">Niet ingevuld</option>
          {opties.map((o) => (
            <option key={o}>{o}</option>
          ))}
          {tekst && !opties.includes(tekst) && <option>{tekst}</option>}
        </select>
      ) : soort === "lang" ? (
        <textarea id={invoerId} value={tekst} onChange={(e) => setTekst(e.target.value)} rows={4} className={`${invoer} mt-1`} autoFocus />
      ) : (
        <span className="mt-1 flex gap-2">
        <input
          id={invoerId}
          value={tekst}
          onChange={(e) => setTekst(e.target.value)}
          inputMode={soort === "getal" ? "numeric" : undefined}
          className={invoer}
          autoFocus
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              opslaan();
            }
            if (e.key === "Escape") setBewerk(false);
          }}
        />
        {metEenheid && <EenheidKeuze waarde={eenheidNu} onWijzig={setEenheidNu} />}
        </span>
      )}
      {fout && (
        <p role="alert" className="mt-1 text-sm text-red-700">
          {fout}
        </p>
      )}
      <div className="mt-2 flex gap-2">
        <button type="button" onClick={opslaan} disabled={bezig} className="rounded-md bg-ink px-4 py-1.5 font-semibold text-white disabled:opacity-60">
          {bezig ? "Opslaan…" : "Opslaan"}
        </button>
        <button type="button" onClick={() => setBewerk(false)} className="rounded-md border border-line px-4 py-1.5 font-semibold">
          Annuleren
        </button>
      </div>
    </div>
  );
}
