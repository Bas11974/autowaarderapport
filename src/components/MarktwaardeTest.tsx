"use client";

import { useActionState } from "react";
import { testMarktwaardeActie, type Uitkomst } from "@/app/acties";
import { EenheidKeuze } from "@/components/EenheidKeuze";

/** Beheer: één kenteken proberen tegen de Marktwaarde-API van autokopen.nl. */
export function MarktwaardeTest({ kenteken, km, knop = "Test marktwaarde" }: { kenteken?: string; km?: number | null; knop?: string } = {}) {
  const [u, actie, bezig] = useActionState<Uitkomst, FormData>(testMarktwaardeActie, { status: "leeg" });
  return (
    <form action={actie} className="mt-4 flex flex-wrap items-end gap-3 rounded-lg border border-line bg-white p-5">
      <label className="block">
        <span className="font-semibold">Kenteken</span>
        <input name="kenteken" defaultValue={kenteken ?? ""} className="mt-1 block w-36 rounded-md border border-line px-3 py-2 uppercase" />
      </label>
      <label className="block">
        <span className="font-semibold">Tellerstand</span>
        <span className="mt-1 flex gap-2">
          <input name="km" inputMode="numeric" defaultValue={km ? String(km) : ""} className="block w-36 rounded-md border border-line px-3 py-2" />
          <EenheidKeuze name="km_eenheid" />
        </span>
      </label>
      <button type="submit" disabled={bezig} className="rounded-md bg-ink px-5 py-2.5 font-semibold text-white disabled:opacity-60">
        {bezig ? "Bezig…" : knop}
      </button>
      {u.melding && (
        <p role={u.status === "fout" ? "alert" : "status"} className={`w-full ${u.status === "fout" ? "text-alert" : "font-semibold text-ok"}`}>
          {u.melding}
        </p>
      )}
    </form>
  );
}
