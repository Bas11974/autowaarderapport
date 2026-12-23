"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { professionalPrullenbakActie, prullenbakActie } from "@/app/beheer/acties";
import type { AanvraagSoort } from "@/lib/fasen";

type Soort = AanvraagSoort | "professional";
type Actie = "weggooien" | "terugzetten" | "definitief";
const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });

/** Knop voor de prullenbak. Weggooien en definitief verwijderen vragen eerst om bevestiging. */
export function PrullenbakKnop({ sleutel, omschrijving, soort, actie, betaald, naar }: { sleutel: string; omschrijving: string; soort: Soort; actie: Actie; betaald?: boolean; naar?: string }) {
  const venster = useRef<HTMLDialogElement>(null);
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState<string | null>(null);
  const router = useRouter();
  const definitief = actie === "definitief";

  async function voerUit() {
    setBezig(true);
    setFout(null);
    const u = await (soort === "professional" ? professionalPrullenbakActie(sleutel, actie) : prullenbakActie(sleutel, actie)).catch(() => ({ status: "fout" as const, melding: "Dit lukte niet. Controleer uw internetverbinding." }));
    setBezig(false);
    if (u.status === "fout") return setFout(u.melding ?? "Dit lukte niet.");
    venster.current?.close();
    if (naar) router.push(naar);
    router.refresh();
  }
  const melding = fout && (
    <p role="alert" className="mt-2 text-alert">
      {fout}
    </p>
  );

  if (actie === "terugzetten")
    return (
      <div>
        <button type="button" disabled={bezig} onClick={voerUit} aria-label={`Zet terug: ${omschrijving}`} className="whitespace-nowrap rounded-md border-2 border-ink px-4 py-1.5 font-semibold hover:bg-mist disabled:opacity-60">
          {bezig ? "Bezig…" : "Terugzetten"}
        </button>
        {melding}
      </div>
    );
  const label = definitief ? "Definitief verwijderen" : "Naar prullenbak";
  return (
    <>
      <button
        type="button"
        onClick={() => {
          setFout(null);
          venster.current?.showModal();
        }}
        aria-label={`${label}: ${omschrijving}`}
        className="whitespace-nowrap rounded-md border border-line bg-white px-4 py-2 font-semibold text-alert hover:border-alert hover:bg-mist"
      >
        {label}
      </button>
      <dialog ref={venster} aria-label={label} className="m-auto w-[min(28rem,calc(100vw-2rem))] whitespace-normal rounded-xl border border-line bg-white p-6 text-left text-base text-ink backdrop:bg-ink/40">
        <h2 className="font-display text-xl font-bold">{definitief ? "Definitief verwijderen?" : "Naar de prullenbak?"}</h2>
        <p className="mt-3 break-words font-semibold">{omschrijving}</p>
        {betaald && <p className="mt-3 font-semibold text-alert">Let op: deze aanvraag is betaald.</p>}
        <p className="mt-3 text-ink-soft">
          {definitief
            ? `Dit kan niet ongedaan worden gemaakt.${soort === "professional" ? " Ook de notities en de aanvragen van deze professional die in de prullenbak staan, worden verwijderd." : ""}${soort === "dossier" ? " Ook de foto's worden verwijderd. Een factuur in Moneybird en een betaling in Mollie blijven staan." : ""}`
            : soort === "professional"
              ? "U kunt de professional later terugzetten. Zolang hij in de prullenbak staat, kan hij geen klanten uitnodigen. Links van bestaande klanten blijven werken. Hij krijgt geen bericht."
              : `U kunt de aanvraag later terugzetten. Zolang hij in de prullenbak staat, werkt de link van de klant niet${soort === "afspraak" ? " en gaan er geen herinneringen uit" : ""}. De klant krijgt geen bericht.`}
        </p>
        {melding}
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" autoFocus disabled={bezig} onClick={() => venster.current?.close()} className="rounded-md border border-line px-4 py-2 font-semibold hover:bg-mist disabled:opacity-60">
            Annuleren
          </button>
          <button type="button" disabled={bezig} onClick={voerUit} className="rounded-md bg-alert px-4 py-2 font-semibold text-white hover:opacity-90 disabled:opacity-60">
            {bezig ? "Bezig…" : label}
          </button>
        </div>
      </dialog>
    </>
  );
}

/** Onderaan een geopende aanvraag: weggooien, of terugzetten als hij al in de prullenbak staat. */
export function PrullenbakBlok({
  sleutel,
  omschrijving,
  soort,
  verwijderdOp,
  verwijderdDoor,
  magVerwijderen,
  betaald,
}: {
  sleutel: string;
  omschrijving: string;
  soort: Soort;
  verwijderdOp?: string | null;
  verwijderdDoor?: string | null;
  magVerwijderen: boolean;
  betaald?: boolean;
}) {
  if (!magVerwijderen && !verwijderdOp) return null;
  return (
    <section aria-label="Verwijderen" className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-white p-5">
      <p className="text-ink-soft">
        {verwijderdOp ? (
          <strong className="text-alert">
            In de prullenbak sinds {datum.format(new Date(verwijderdOp))}
            {verwijderdDoor && ` (${verwijderdDoor})`}
          </strong>
        ) : (
          soort === "professional" ? "Deze professional verwijderen? Tijdelijk stoppen kan ook: zet hem dan op inactief." : "Is dit een test of dubbele aanvraag? Verplaats hem naar de prullenbak."
        )}
      </p>
      {magVerwijderen &&
        (verwijderdOp ? (
          <PrullenbakKnop sleutel={sleutel} omschrijving={omschrijving} soort={soort} actie="terugzetten" />
        ) : (
          <PrullenbakKnop sleutel={sleutel} omschrijving={omschrijving} soort={soort} actie="weggooien" betaald={betaald} naar={soort === "professional" ? "/beheer/professionals" : "/beheer/aanvragen"} />
        ))}
    </section>
  );
}
