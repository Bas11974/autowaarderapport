"use client";

import { useActionState } from "react";
import { zetKortingActie, type Uitkomst } from "@/app/acties";

export function WaardemodelInstelling({ huidig }: { huidig: number }) {
  const [u, actie, bezig] = useActionState<Uitkomst, FormData>(zetKortingActie, { status: "leeg" });
  return (
    <form action={actie} className="mt-4 flex flex-wrap items-end gap-3 rounded-lg border border-line bg-white p-5">
      <label className="block">
        <span className="font-semibold">Verschil vraag- en verkoopprijs</span>
        <span className="block text-sm text-ink-soft">Dit percentage gaat van de vraagprijzen af.</span>
        <span className="mt-1 flex items-center gap-2">
          <input name="korting" inputMode="decimal" defaultValue={String(huidig)} className="w-24 rounded-md border border-line px-3 py-2" />
          <span>%</span>
        </span>
      </label>
      <button type="submit" disabled={bezig} className="rounded-md bg-ink px-5 py-2.5 font-semibold text-white disabled:opacity-60">
        {bezig ? "Bezig…" : "Opslaan"}
      </button>
      {u.melding && (
        <p role={u.status === "fout" ? "alert" : "status"} className={`w-full ${u.status === "fout" ? "text-alert" : "font-semibold text-ok"}`}>
          {u.melding}
        </p>
      )}
    </form>
  );
}
