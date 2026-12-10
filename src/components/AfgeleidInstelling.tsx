"use client";

import { useActionState } from "react";
import { zetAfgeleidActie, type Uitkomst } from "@/app/acties";

const VELDEN: [string, string][] = [
  ["band_4", "Bandbreedte bij nauwkeurigheid 4 (zeer nauwkeurig)"],
  ["band_3", "Bandbreedte bij nauwkeurigheid 3 (nauwkeurig)"],
  ["band_2", "Bandbreedte bij nauwkeurigheid 2 (redelijk nauwkeurig)"],
  ["band_1", "Bandbreedte bij nauwkeurigheid 1 (indicatief)"],
  ["handel", "Handelswaarde: marktwaarde min (tot autokopen inkoop_norm meestuurt)"],
  ["inruil", "Inruilprijs: handelswaarde min"],
];

/** Beheer: percentages voor de waarden die we uit de marktwaarde van autokopen.nl afleiden. */
export function AfgeleidInstelling({ huidig }: { huidig: Record<string, number> }) {
  const [u, actie, bezig] = useActionState<Uitkomst, FormData>(zetAfgeleidActie, { status: "leeg" });
  return (
    <form action={actie} className="mt-4 rounded-lg border border-line bg-white p-5">
      <p className="text-sm text-ink-soft">
        De bandbreedte in het gratis rapport is plus en min dit percentage rond de verkoopprijs (marktwaarde min het percentage hierboven), afgerond op € 500.
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {VELDEN.map(([k, label]) => (
          <label key={k} className="block">
            <span className="text-sm font-semibold">{label}</span>
            <span className="mt-1 flex items-center gap-2">
              <input name={k} inputMode="decimal" defaultValue={String(huidig[k])} className="w-24 rounded-md border border-line px-3 py-2" />
              <span>%</span>
            </span>
          </label>
        ))}
      </div>
      <button type="submit" disabled={bezig} className="mt-4 rounded-md bg-ink px-5 py-2.5 font-semibold text-white disabled:opacity-60">
        {bezig ? "Bezig…" : "Opslaan"}
      </button>
      {u.melding && (
        <p role={u.status === "fout" ? "alert" : "status"} className={`mt-2 ${u.status === "fout" ? "text-alert" : "font-semibold text-ok"}`}>
          {u.melding}
        </p>
      )}
    </form>
  );
}
