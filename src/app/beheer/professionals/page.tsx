import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { zetVerzoekStatus } from "@/app/acties";
import { PrullenbakKnop } from "@/components/beheer/PrullenbakBlok";
import { alleAanbrengers, alleVerzoeken, type VerzoekStatus } from "@/lib/opslag";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "Professionals", robots: { index: false, follow: false } };

const DIENST = { fysiek: "Taxatie op locatie", uitgebreid: "Uitgebreid rapport", basis: "Online rapport" };
const STATUSSEN: VerzoekStatus[] = ["verstuurd", "geopend", "geboekt", "uitgevoerd", "geannuleerd"];
const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });

async function Inhoud() {
  await connection();
  const g = await vereisRecht("instellingen");
  const magVerwijderen = g.rechten.includes("aanvragen") && g.rechten.includes("gebruikers");
  const [alle, aanbrengers] = await Promise.all([alleVerzoeken(), alleAanbrengers()]);
  const verzoeken = alle.filter((v) => !v.verwijderd_op);
  const perId = new Map(aanbrengers.map((a) => [a.id, a]));
  const uitbetalen = aanbrengers
    .map((a) => ({ a, n: verzoeken.filter((v) => v.aanbrenger_id === a.id && v.dienst === "fysiek" && v.status === "uitgevoerd").length }))
    .filter((x) => x.n > 0);
  return (
    <>
      <section className="mt-10">
        <h2 className="font-display text-2xl font-bold">Aanvragen via het portaal</h2>
        {verzoeken.length === 0 ? (
          <p className="mt-3 text-ink-soft">Nog geen aanvragen.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line rounded-lg border border-line bg-white">
            {verzoeken.map((v) => {
              const a = perId.get(v.aanbrenger_id);
              return (
                <li key={v.id} id={`verzoek-${v.id}`} className="grid gap-3 px-5 py-4 md:grid-cols-[1fr_auto]">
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
                  {magVerwijderen && (
                    <details className="md:col-span-2">
                      <summary className="cursor-pointer text-sm text-ink-soft">Meer</summary>
                      <div className="mt-2">
                        <PrullenbakKnop sleutel={`verzoek:${v.id}`} omschrijving={`${v.klant_naam}, ${v.kenteken ?? "geen kenteken"}`} soort="verzoek" actie="weggooien" />
                      </div>
                    </details>
                  )}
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
    <div className="max-w-5xl px-5 pt-8 lg:px-10">
      <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-tight">Professionals</h1>
      <p className="mt-2 text-ink-soft">Aanmeldingen via het portaal, hun aanvragen en de vergoedingen.</p>
      <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
        <Inhoud />
      </Suspense>
    </div>
  );
}
