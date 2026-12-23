import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { uitloggen } from "@/app/acties";
import { VerzoekFormulier } from "@/components/Formulieren";
import { euroPrecies } from "@/lib/afspraak-kalender";
import { magPortaalIn, provisieVan, verzoekenVan, vindAanbrenger, type VerzoekStatus } from "@/lib/opslag";
import { huidigeEmail } from "@/lib/sessie";

export const metadata: Metadata = { title: "Portaal", robots: { index: false } };

const STATUS: Record<VerzoekStatus, [string, string]> = {
  verstuurd: ["Uitnodiging verstuurd", "bg-mist"],
  geopend: ["Geopend door klant", "bg-mist"],
  geboekt: ["Ingepland", "bg-plate/30"],
  uitgevoerd: ["Uitgevoerd", "bg-ok/15 text-ok"],
  geannuleerd: ["Geannuleerd", "bg-alert/10 text-alert"],
};
const DIENST = { fysiek: "Taxatie op locatie", uitgebreid: "Uitgebreid rapport", basis: "Online rapport" };
const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", timeZone: "Europe/Amsterdam" });

async function Inhoud() {
  await connection(); // persoonlijke pagina: nooit vooraf opbouwen
  const email = await huidigeEmail();
  if (!email) redirect("/inloggen?doel=portaal");
  const a = await vindAanbrenger(email);
  if (!a) redirect("/portaal/aanmelden");
  if (!magPortaalIn(a))
    return (
      <div className="rounded-lg border border-line bg-white px-6 py-6">
        <h1 className="font-display text-2xl font-bold">Uw account is niet actief</h1>
        <p className="mt-2 text-ink-soft">U kunt op dit moment geen klanten uitnodigen. Heeft u vragen? Mail naar info@autowaarderapport.nl.</p>
        <form action={uitloggen} className="mt-4">
          <button type="submit" className="text-eu underline underline-offset-4">Uitloggen</button>
        </form>
      </div>
    );
  const vergoeding = provisieVan(a);
  const verzoeken = await verzoekenVan(a.id);
  const uitgevoerd = verzoeken.filter((v) => v.dienst === "fysiek" && v.status === "uitgevoerd").length;
  const lopend = verzoeken.filter((v) => v.status === "verstuurd" || v.status === "geopend" || v.status === "geboekt").length;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-ink-soft">{a.kantoor}</p>
          <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">Welkom, {a.naam.split(" ")[0]}</h1>
        </div>
        <form action={uitloggen}>
          <button type="submit" className="text-eu underline underline-offset-4">
            Uitloggen
          </button>
        </form>
      </div>

      <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line">
        {[
          ["Uitnodigingen", String(verzoeken.length)],
          ["Lopend", String(lopend)],
          ["Uw vergoeding", euroPrecies(uitgevoerd * vergoeding)],
        ].map(([k, w]) => (
          <div key={k} className="bg-white px-4 py-4">
            <dt className="text-sm text-ink-soft">{k}</dt>
            <dd className="font-display text-2xl font-bold">{w}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-sm text-ink-soft">{euroPrecies(vergoeding)} per uitgevoerde taxatie op locatie. We betalen maandelijks uit.</p>

      <div className="mt-10">
        <VerzoekFormulier />
      </div>

      <section aria-labelledby="klanten" className="mt-12">
        <h2 id="klanten" className="font-display text-2xl font-bold">Uw klanten</h2>
        {verzoeken.length === 0 ? (
          <p className="mt-3 text-ink-soft">Nog geen uitnodigingen. Nodig hierboven uw eerste klant uit.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-white">
            {verzoeken.map((v) => (
              <li key={v.id} className="grid gap-1 px-5 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <p className="font-semibold">
                    {v.klant_naam}
                    {v.kenteken && <span className="ml-2 font-normal text-ink-soft">{v.kenteken}</span>}
                  </p>
                  <p className="text-sm text-ink-soft">
                    {DIENST[v.dienst]} · uitgenodigd {datum.format(new Date(v.aangemaakt_op))}
                    {v.postcode && ` · ${v.postcode}`}
                  </p>
                </div>
                <span className={`justify-self-start rounded-full px-3 py-1 text-sm font-medium sm:justify-self-end ${STATUS[v.status][1]}`}>
                  {STATUS[v.status][0]}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-12">
      <Suspense fallback={<p className="text-ink-soft">Portaal laden…</p>}>
        <Inhoud />
      </Suspense>
    </div>
  );
}
