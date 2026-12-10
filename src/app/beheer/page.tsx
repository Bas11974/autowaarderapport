import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { keurReviewActie, koppelMoneybirdActie, zetVerzoekStatus } from "@/app/acties";
import { taxateurOpId } from "@/lib/taxateurs";
import { controleerMoneybird, moneybirdActief } from "@/lib/moneybird";
import Link from "next/link";
import { aantalGarageAutos, alleAanbrengers, alleDossiers, alleVerzoeken, heeftBetalingKolom, teKeurenReviews, type VerzoekStatus } from "@/lib/opslag";
import { PRODUCT_NAAM } from "@/lib/vragenlijst";
import { huidigeEmail, isBeheerder } from "@/lib/sessie";

export const metadata: Metadata = { title: "Beheer", robots: { index: false, follow: false } };

const DIENST = { fysiek: "Taxatie op locatie", uitgebreid: "Uitgebreid rapport", basis: "Online rapport" };
const STATUSSEN: VerzoekStatus[] = ["verstuurd", "geopend", "geboekt", "uitgevoerd", "geannuleerd"];
const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });

async function Inhoud() {
  await connection();
  const email = await huidigeEmail();
  if (!email) redirect("/beheer/inloggen");
  if (!isBeheerder(email)) redirect("/beheer/inloggen?geenbeheer=1");
  const [verzoeken, aanbrengers, garage, dossiers, reviews] = await Promise.all([
    alleVerzoeken(),
    alleAanbrengers(),
    aantalGarageAutos(),
    alleDossiers().catch(() => []),
    teKeurenReviews().catch(() => []),
  ]);
  const [mb, kolom] = moneybirdActief() ? await Promise.all([controleerMoneybird(), heeftBetalingKolom()]) : [null, true];
  const perId = new Map(aanbrengers.map((a) => [a.id, a]));
  const uitbetalen = aanbrengers
    .map((a) => ({ a, n: verzoeken.filter((v) => v.aanbrenger_id === a.id && v.dienst === "fysiek" && v.status === "uitgevoerd").length }))
    .filter((x) => x.n > 0);

  return (
    <>
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">Beheer</h1>
      <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-5">
        {[
          ["Professionals", aanbrengers.length],
          ["Aanvragen", verzoeken.length],
          ["Ingepland", verzoeken.filter((v) => v.status === "geboekt").length],
          ["Te beoordelen", dossiers.filter((d) => d.status === "ingediend").length],
          ["Mijn Garage", `${garage.gebruikers} / ${garage.autos} auto's`],
        ].map(([k, w]) => (
          <div key={String(k)} className="bg-white px-4 py-4">
            <dt className="text-sm text-ink-soft">{k}</dt>
            <dd className="font-display text-2xl font-bold">{w}</dd>
          </div>
        ))}
      </dl>

      {moneybirdActief() && (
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

      <p className="mt-6">
        <Link href="/beheer/waardes" className="font-semibold text-eu underline underline-offset-4">
          Waardedatabase bekijken en aanvullen
        </Link>
        {" · "}
        <Link href="/beheer/modelinfo" className="font-semibold text-eu underline underline-offset-4">
          Informatiepagina&apos;s en beelden
        </Link>
      </p>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">Waarderapporten</h2>
        {dossiers.length === 0 ? (
          <p className="mt-3 text-ink-soft">Nog geen online of uitgebreide waarderapporten.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-white">
            {dossiers.map((d) => (
              <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                <div>
                  <Link href={`/beheer/dossiers/${d.id}`} className="font-semibold text-eu underline underline-offset-4">
                    {d.voertuig.merk} {d.voertuig.model}
                  </Link>{" "}
                  <span className="text-ink-soft">
                    {d.voertuig.kenteken ?? "geen kenteken"} · {PRODUCT_NAAM[d.product]} · {d.email} · {datum.format(new Date(d.aangemaakt_op))}
                  </span>
                </div>
                <span className="flex flex-wrap gap-2">
                {d.betaling && (
                  <span className={`rounded-full px-3 py-1 text-sm font-medium ${d.betaling.status === "betaald" ? "bg-ok/15 text-ok" : "bg-plate/40"}`}>
                    {d.betaling.status === "betaald" ? "Betaald" : "Niet betaald"}
                  </span>
                )}
                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${d.status === "ingediend" ? "bg-plate/40" : d.status === "goedgekeurd" ? "bg-ok/15 text-ok" : "bg-mist"}`}
                >
                  {{ open: "Klant vult in", ingediend: "Te beoordelen", meer_info: "Wacht op aanvulling", goedgekeurd: "Goedgekeurd", geannuleerd: "Geannuleerd" }[d.status]}
                </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">Aanvragen via het portaal</h2>
        {verzoeken.length === 0 ? (
          <p className="mt-3 text-ink-soft">Nog geen aanvragen.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-white">
            {verzoeken.map((v) => {
              const a = perId.get(v.aanbrenger_id);
              return (
                <li key={v.id} className="grid gap-3 px-5 py-4 md:grid-cols-[1fr_auto]">
                  <div>
                    <p className="font-semibold">
                      {v.klant_naam} <span className="font-normal text-ink-soft">{v.klant_email}</span>
                    </p>
                    <p className="text-sm text-ink-soft">
                      {DIENST[v.dienst]} · {v.kenteken ?? "geen kenteken"} · {datum.format(new Date(v.aangemaakt_op))}
                      {a && ` · via ${a.naam}, ${a.kantoor}`}
                    </p>
                    {(v.postcode || v.telefoon || v.voorkeur) && (
                      <p className="text-sm">
                        {[v.postcode, v.telefoon, v.voorkeur].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                  <form action={zetVerzoekStatus} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={v.id} />
                    <select name="status" defaultValue={v.status} aria-label={`Status van ${v.klant_naam}`} className="rounded-md border border-line bg-white px-2 py-1.5">
                      {STATUSSEN.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <button type="submit" className="rounded-md border-2 border-ink px-3 py-1 font-semibold hover:bg-mist">
                      Opslaan
                    </button>
                  </form>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">Uit te betalen vergoedingen</h2>
        {uitbetalen.length === 0 ? (
          <p className="mt-3 text-ink-soft">Nog geen uitgevoerde taxaties op locatie.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-white">
            {uitbetalen.map(({ a, n }) => (
              <li key={a.id} className="flex justify-between gap-4 px-5 py-3">
                <span>
                  {a.naam}, {a.kantoor} <span className="text-ink-soft">{a.kvk ? `KvK ${a.kvk}` : "geen KvK"}</span>
                </span>
                <span className="font-semibold">
                  {n} × € 10 = € {n * 10}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">Professionals</h2>
        <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-white">
          {aanbrengers.map((a) => (
            <li key={a.id} className="px-5 py-3">
              <span className="font-semibold">{a.naam}</span>, {a.kantoor} <span className="text-ink-soft">· {a.soort} · {a.email}{a.telefoon ? ` · ${a.telefoon}` : ""}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-12">
      <Suspense fallback={<p className="text-ink-soft">Beheer laden…</p>}>
        <Inhoud />
      </Suspense>
    </div>
  );
}
