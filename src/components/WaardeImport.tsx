"use client";

import { useActionState } from "react";
import { importeerWaarnemingen, type Uitkomst } from "@/app/acties";

export function WaardeImport() {
  const [u, actie, bezig] = useActionState<Uitkomst, FormData>(importeerWaarnemingen, { status: "leeg" });
  return (
    <form action={actie} className="mt-4 space-y-3 rounded-lg border border-line bg-white p-5">
      <label className="block">
        <span className="font-semibold">Regels plakken</span>
        <textarea
          name="csv"
          rows={6}
          placeholder={"Fiat; Nuova 500 L; 1971; 62000; 11950; advertentie; AutoTrack; https://...; 2026-11-20\nPorsche; 911 Carrera 3.2; 1987; ; 89000; veiling; Bring a Trailer; https://..."}
          className="mt-1 w-full rounded-md border border-line px-3 py-2 font-mono text-sm"
        />
      </label>
      <label className="block">
        <span className="font-semibold">Of een CSV-bestand</span>
        <input type="file" name="bestand" accept=".csv,text/csv,text/plain" className="mt-1 block" />
      </label>
      {u.melding && (
        <p role={u.status === "fout" ? "alert" : "status"} className={u.status === "fout" ? "text-alert" : "font-semibold text-ok"}>
          {u.melding}
        </p>
      )}
      <button type="submit" disabled={bezig} className="rounded-md bg-ink px-5 py-2.5 font-semibold text-white disabled:opacity-60">
        {bezig ? "Bezig met importeren…" : "Importeren"}
      </button>
    </form>
  );
}
