import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { uitloggen, verwijderGarageAuto } from "@/app/acties";
import { AutoBewerkenFormulier, AutoToevoegenFormulier } from "@/components/Formulieren";
import { youngtimerGrens } from "@/lib/fiscaal";
import { autosVan, type GarageAuto } from "@/lib/opslag";
import { huidigeEmail } from "@/lib/sessie";
import { bijUitgebreid } from "@/lib/aanbod";

export const metadata: Metadata = { title: "Mijn Garage", robots: { index: false } };

const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" });

function hertaxatie(a: GarageAuto, nu: Date): { tekst: string; urgent: boolean } {
  if (!a.laatste_taxatie) return { tekst: "Vul de datum van uw laatste taxatie in, dan rekenen we uit wanneer u moet hertaxeren.", urgent: false };
  const volgende = new Date(a.laatste_taxatie);
  volgende.setFullYear(volgende.getFullYear() + 2);
  const maanden = Math.round((volgende.getTime() - nu.getTime()) / (30.44 * 86_400_000));
  if (maanden <= 0) return { tekst: `Hertaxatie nodig: uw laatste taxatie is meer dan 2 jaar oud (sinds ${datum.format(volgende)}).`, urgent: true };
  if (maanden <= 3) return { tekst: `Hertaxatie over ${maanden} ${maanden === 1 ? "maand" : "maanden"}, op ${datum.format(volgende)}.`, urgent: true };
  return { tekst: `Volgende hertaxatie op ${datum.format(volgende)}.`, urgent: false };
}

async function Inhoud() {
  await connection(); // persoonlijke pagina: nooit vooraf opbouwen
  const email = await huidigeEmail();
  if (!email) redirect("/inloggen?doel=garage");
  const autos = await autosVan(email);
  const nu = new Date();
  const grens = youngtimerGrens();

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-ink-soft">{email}</p>
          <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">Mijn Garage</h1>
        </div>
        <form action={uitloggen}>
          <button type="submit" className="text-eu underline underline-offset-4">
            Uitloggen
          </button>
        </form>
      </div>
      <p className="mt-3 rounded-md bg-plate/25 px-4 py-3">
        U gebruikt Mijn Garage nu gratis. Het abonnement van € 9 per maand, met het ondertekende hertaxatierapport elke 2 jaar, start zodra de
        betalingen open zijn. U hoort het vooraf van ons.
      </p>

      <section aria-labelledby="autos" className="mt-10">
        <h2 id="autos" className="font-display text-2xl font-bold">
          {autos.length === 0 ? "Nog geen auto's" : autos.length === 1 ? "Uw auto" : `Uw ${autos.length} auto's`}
        </h2>
        <div className="mt-4 space-y-6">
          {autos.map((a) => {
            const h = hertaxatie(a, nu);
            const leeftijd = a.bouwjaar ? nu.getFullYear() - a.bouwjaar : null;
            return (
              <article key={a.id} className="rounded-lg border border-line bg-white">
                <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-6 py-4">
                  <div>
                    {a.kenteken && <p className="font-display text-sm font-bold tracking-[0.08em] text-ink-soft">{a.kenteken}</p>}
                    <h3 className="font-display text-xl font-bold">
                      {a.merk} {a.model}
                    </h3>
                    <p className="text-ink-soft">
                      {a.bouwjaar ? `Bouwjaar ${a.bouwjaar}` : "Bouwjaar onbekend"}
                      {leeftijd !== null && leeftijd >= 40 && " · oldtimer"}
                      {leeftijd !== null && leeftijd >= grens.jaren && leeftijd < 40 && " · youngtimer"}
                    </p>
                  </div>
                  <form action={verwijderGarageAuto}>
                    <input type="hidden" name="id" value={a.id} />
                    <button type="submit" className="text-sm text-ink-soft underline underline-offset-4 hover:text-alert">
                      Verwijderen
                    </button>
                  </form>
                </header>
                <div className="space-y-4 px-6 py-5">
                  <p className={h.urgent ? "font-semibold text-alert" : "text-ink-soft"}>{h.tekst}</p>
                  {h.urgent && (
                    <Link href={bijUitgebreid("/uitgebreid-waarderapport", "/taxatie/fysiek")} className="inline-block rounded-md bg-plate px-5 py-2.5 font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)]">
                      Vraag een nieuw rapport aan
                    </Link>
                  )}
                  <AutoBewerkenFormulier id={a.id} kilometerstand={a.kilometerstand} laatsteTaxatie={a.laatste_taxatie} notities={a.notities} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="mt-10">
        <AutoToevoegenFormulier />
      </div>
    </>
  );
}

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-12">
      <Suspense fallback={<p className="text-ink-soft">Uw garage laden…</p>}>
        <Inhoud />
      </Suspense>
    </div>
  );
}
