import { aanvragenPerKanaal } from "@/lib/herkomst-opslag";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { keurReviewActie, koppelMoneybirdActie } from "@/app/acties";
import { taxateurOpId } from "@/lib/taxateurs";
import { controleerMoneybird, moneybirdActief } from "@/lib/moneybird";
import { aantalGarageAutos, heeftBetalingKolom, teKeurenReviews } from "@/lib/opslag";
import { alleAanvragen, type AanvraagRij } from "@/lib/overzicht";
import { vandaagInNederland } from "@/lib/afspraak-kalender";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "Beheer", robots: { index: false, follow: false } };

function Lijst({ titel, rijen, leeg, meer }: { titel: string; rijen: AanvraagRij[]; leeg: string; meer?: string }) {
  return (
    <section className="rounded-xl border border-line bg-white">
      <header className="flex items-center justify-between border-b border-line px-5 py-3">
        <h2 className="font-display text-lg font-bold">{titel}</h2>
        {meer && <Link href={meer} className="text-sm text-eu underline underline-offset-4">Alles bekijken</Link>}
      </header>
      {rijen.length === 0 ? (
        <p className="px-5 py-4 text-ink-soft">{leeg}</p>
      ) : (
        <ul className="divide-y divide-line">
          {rijen.slice(0, 8).map((r) => (
            <li key={r.sleutel} className="px-5 py-3">
              <Link href={r.href} className="font-semibold hover:text-eu hover:underline">{r.naam}</Link>
              {r.aandacht && <span className="ml-2 text-amber-500" title="Ligt er al langer dan een dag">▲</span>}
              <p className="text-sm text-ink-soft">{[r.soortNaam, r.voertuig, r.planning].filter(Boolean).join(" · ")}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

async function Inhoud({ searchParams }: { searchParams: PageProps<"/beheer">["searchParams"] }) {
  await connection();
  const g = await vereisRecht();
  const sp = await searchParams;
  const r = new Set(g.rechten);
  const [rijen, garage, reviews, kanalen] = await Promise.all([
    r.has("aanvragen") ? alleAanvragen() : Promise.resolve([] as AanvraagRij[]),
    aantalGarageAutos().catch(() => ({ autos: 0, gebruikers: 0 })),
    r.has("instellingen") ? teKeurenReviews().catch(() => []) : Promise.resolve([]),
    r.has("aanvragen") ? aanvragenPerKanaal().catch(() => null) : Promise.resolve([]),
  ]);
  const [mb, kolom] = r.has("instellingen") && moneybirdActief() ? await Promise.all([controleerMoneybird(), heeftBetalingKolom()]) : [null, true];
  const vandaag = vandaagInNederland();
  const komend = rijen.filter((x) => x.fase === "ingepland" && x.planningSort >= vandaag).sort((a, b) => a.planningSort.localeCompare(b.planningSort));

  return (
    <>
      <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-tight">Overzicht</h1>
      {sp.geenrecht && (
        <p role="alert" className="mt-4 rounded-md border border-alert/40 bg-white px-4 py-3 text-alert">U heeft geen rechten voor die pagina. Vraag een beheerder om uw rechten aan te passen.</p>
      )}
      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-5">
        {[
          ["Te plannen", rijen.filter((x) => x.fase === "plannen").length],
          ["Ingepland", komend.length],
          ["Te beoordelen", rijen.filter((x) => x.fase === "beoordelen").length],
          ["Wacht op klant", rijen.filter((x) => x.fase === "wacht").length],
          ["Mijn Garage", `${garage.gebruikers} / ${garage.autos}`],
        ].map(([k, w]) => (
          <div key={String(k)} className="bg-white px-4 py-4">
            <dt className="text-sm text-ink-soft">{k}</dt>
            <dd className="font-display text-2xl font-bold">{w}</dd>
          </div>
        ))}
      </dl>

      {mb && (
        <form action={koppelMoneybirdActie} className="mt-6 flex flex-wrap items-center gap-3 rounded-lg border border-line bg-white px-5 py-4">
          <div className="flex-1">
            <p className={mb?.ok && kolom ? "font-semibold text-ok" : "font-semibold text-red-700"}>
              {mb?.melding}
              {!kolom && " De kolom betaling ontbreekt in Supabase: draai eerst 005_betaling.sql."}
            </p>
            <p className="text-ink-soft">Klik eenmalig op de knop, zodat Moneybird de site laat weten wanneer een factuur is betaald.</p>
          </div>
          <button type="submit" className="rounded-md border-2 border-ink px-4 py-2 font-semibold hover:bg-mist">
            Betaalmeldingen aanzetten
          </button>
        </form>
      )}


      {r.has("aanvragen") && (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Lijst titel="Te plannen" rijen={rijen.filter((x) => x.fase === "plannen")} leeg="Niets in te plannen." meer="/beheer/aanvragen" />
          <Lijst titel="Komende afspraken" rijen={komend} leeg="Geen afspraken ingepland." meer="/beheer/aanvragen?weergave=kanban" />
          <Lijst titel="Te beoordelen" rijen={rijen.filter((x) => x.fase === "beoordelen")} leeg="Geen rapporten te beoordelen." meer="/beheer/aanvragen" />
        </div>
      )}

      {r.has("aanvragen") && (
        <section className="mt-8 rounded-xl border border-line bg-white px-5 py-4">
          <h2 className="font-display text-lg font-bold">Aanvragen per kanaal, laatste 90 dagen</h2>
          {kanalen === null ? (
            <p className="mt-2 text-ink-soft">Nog niet actief. Voer 022_herkomst.sql uit in Supabase.</p>
          ) : kanalen.length === 0 ? (
            <p className="mt-2 text-ink-soft">Nog geen aanvragen.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="mt-3 w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-line">
                    {["Kanaal", "Gratis", "Online", "Uitgebreid", "Op locatie", "Totaal"].map((k, i) => (
                      <th key={k} className={`py-2 pr-3 font-semibold ${i ? "text-right" : ""}`}>{k}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-mist">
                  {kanalen.map((k) => (
                    <tr key={k.kanaal}>
                      <td className="py-2 pr-3">{k.kanaal}</td>
                      {[k.gratis, k.online, k.uitgebreid, k.locatie, k.totaal].map((n, i) => (
                        <td key={i} className="py-2 pr-3 text-right">{n || ""}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {reviews.length > 0 && (
        <section id="reviews" className="mt-10">
          <h2 className="font-display text-2xl font-bold">Reviews te keuren ({reviews.length})</h2>
          <p className="mt-1 text-ink-soft">Bevestigd door de schrijver via e-mail. Keur alleen goed wat over een eigen ervaring gaat en niet beledigend is.</p>
          <ul className="mt-4 space-y-3">
            {reviews.map((r) => (
              <li key={r.id} className="rounded-lg border border-line bg-white px-5 py-4">
                <p className="font-semibold">
                  {taxateurOpId(r.taxateur)?.naam ?? r.taxateur}: {"★".repeat(r.score)}
                  <span className="sr-only"> {r.score} van 5</span>
                </p>
                <p className="text-sm text-ink-soft">
                  {r.naam}
                  {r.plaats ? ` uit ${r.plaats}` : ""} · {r.email}
                </p>
                <p className="mt-2 whitespace-pre-line">{r.tekst}</p>
                <div className="mt-3 flex gap-2">
                  {(["goedgekeurd", "afgewezen"] as const).map((st) => (
                    <form key={st} action={keurReviewActie}>
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="taxateur" value={r.taxateur} />
                      <input type="hidden" name="status" value={st} />
                      <button
                        type="submit"
                        className={st === "goedgekeurd" ? "rounded-md bg-ink px-4 py-2 font-semibold text-white" : "rounded-md border border-line px-4 py-2 font-semibold"}
                      >
                        {st === "goedgekeurd" ? "Plaatsen" : "Afwijzen"}
                      </button>
                    </form>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

    </>
  );
}

export default function Page(props: PageProps<"/beheer">) {
  return (
    <div className="px-5 pt-8 lg:px-10">
      <Suspense fallback={<p className="text-ink-soft">Beheer laden…</p>}>
        <Inhoud searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
