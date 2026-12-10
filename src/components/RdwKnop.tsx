"use client";

import { useActionState } from "react";
import { haalRdwStatsActie, type Uitkomst } from "@/app/acties";

export function RdwKnop() {
  const [u, actie, bezig] = useActionState<Uitkomst, FormData>(haalRdwStatsActie, { status: "leeg" });
  return (
    <form action={actie} className="mt-6 rounded-lg border border-line bg-white px-5 py-4">
      <p className="font-semibold">RDW-aantallen per model</p>
      <p className="text-ink-soft">Worden elke nacht vanzelf bijgewerkt. Ophalen duurt ongeveer een minuut.</p>
      {u.melding && (
        <p role={u.status === "fout" ? "alert" : "status"} className={u.status === "fout" ? "mt-2 text-alert" : "mt-2 font-semibold text-ok"}>
          {u.melding}
        </p>
      )}
      <button type="submit" disabled={bezig} className="mt-3 rounded-md border-2 border-ink px-4 py-2 font-semibold hover:bg-mist disabled:opacity-60">
        {bezig ? "Bezig met ophalen…" : "Nu ophalen"}
      </button>
    </form>
  );
}
