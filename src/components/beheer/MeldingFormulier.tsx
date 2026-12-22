"use client";

import { useActionState } from "react";
import { stuurMeldingActie, type BeheerUitkomst } from "@/app/beheer/acties";

const START: BeheerUitkomst = { status: "leeg" };

export function MeldingFormulier({ sleutel, gebruikers }: { sleutel: string; gebruikers: { email: string; naam: string; adressen: string; aan: boolean }[] }) {
  const [u, actie, bezig] = useActionState(stuurMeldingActie, START);
  return (
    <section aria-labelledby="melding" className="mt-10 rounded-xl border border-line bg-white p-5">
      <h2 id="melding" className="font-display text-xl font-bold">
        Melding naar taxateurs sturen
      </h2>
      <p className="mt-1 text-sm text-ink-soft">Stuurt de gegevens van deze aanvraag met een link naar het beheer. De klant krijgt hier geen bericht van.</p>
      <form action={actie} className="mt-4 space-y-4">
        <input type="hidden" name="sleutel" value={sleutel} />
        <div className="space-y-2">
          {gebruikers.map((g) => (
            <label key={g.email} className="flex items-start gap-2">
              <input type="checkbox" name="gebruikers" value={g.email} defaultChecked={g.aan} className="mt-1 h-4 w-4 accent-ink" />
              <span className="min-w-0 break-words">
                {g.naam !== g.email && <strong>{g.naam} </strong>}
                <span className="text-ink-soft">{g.adressen}</span>
              </span>
            </label>
          ))}
        </div>
        {u.status !== "leeg" && (
          <p role={u.status === "fout" ? "alert" : "status"} className={u.status === "fout" ? "text-alert" : "text-ok"}>
            {u.melding}
          </p>
        )}
        <button type="submit" disabled={bezig} className="rounded-md border-2 border-ink px-5 py-2 font-semibold hover:bg-mist disabled:opacity-60">
          {bezig ? "Versturen…" : "Melding versturen"}
        </button>
      </form>
    </section>
  );
}
