"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { verwijderAanvraag } from "@/app/beheer/acties";
import type { AanvraagRij } from "@/lib/overzicht";

/** Verwijdert één aanvraag, na bevestiging in een venster met de gegevens van die aanvraag. */
export function VerwijderKnop({ rij }: { rij: AanvraagRij }) {
  const venster = useRef<HTMLDialogElement>(null);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState<string | null>(null);
  const router = useRouter();

  async function verwijder() {
    setBezig(true);
    setFout(null);
    const u = await verwijderAanvraag(rij.sleutel).catch(() => ({ status: "fout" as const, melding: "Verwijderen lukte niet. Controleer uw internetverbinding." }));
    setBezig(false);
    if (u.status === "fout") return setFout(u.melding ?? "Verwijderen lukte niet.");
    venster.current?.close();
    router.refresh();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setFout(null);
          venster.current?.showModal();
        }}
        aria-label={`Verwijder aanvraag van ${rij.naam}, ${rij.voertuig || "geen voertuig"}`}
        className="rounded-md border border-line px-3 py-1 text-sm font-semibold text-alert hover:border-alert hover:bg-mist"
      >
        Verwijderen
      </button>
      <dialog ref={venster} aria-label="Aanvraag verwijderen" className="m-auto w-[min(28rem,calc(100vw-2rem))] whitespace-normal rounded-xl border border-line bg-white p-6 text-left text-base text-ink backdrop:bg-ink/40">
        <h2 className="font-display text-xl font-bold">Aanvraag verwijderen?</h2>
        <p className="mt-3">
          <strong className="break-words">{rij.naam}</strong>
          <br />
          {[rij.soortNaam, rij.voertuig].filter(Boolean).join(" · ")}
        </p>
        {rij.betaald && <p className="mt-3 font-semibold text-alert">Let op: deze aanvraag is betaald.</p>}
        <p className="mt-3 text-ink-soft">
          Dit kan niet ongedaan worden gemaakt. De klant krijgt geen bericht.
          {rij.soort === "dossier" && " Ook de foto's worden verwijderd. Een factuur in Moneybird en een betaling in Mollie blijven staan."}
        </p>
        {fout && (
          <p role="alert" className="mt-3 text-alert">
            {fout}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" autoFocus disabled={bezig} onClick={() => venster.current?.close()} className="rounded-md border border-line px-4 py-2 font-semibold hover:bg-mist disabled:opacity-60">
            Annuleren
          </button>
          <button type="button" disabled={bezig} onClick={verwijder} className="rounded-md bg-alert px-4 py-2 font-semibold text-white hover:opacity-90 disabled:opacity-60">
            {bezig ? "Bezig…" : "Definitief verwijderen"}
          </button>
        </div>
      </dialog>
    </>
  );
}
