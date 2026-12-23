import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { PrullenbakKnop } from "@/components/beheer/PrullenbakBlok";
import { alleAanbrengers } from "@/lib/opslag";
import { prullenbak } from "@/lib/overzicht";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "Prullenbak", robots: { index: false, follow: false } };

const datum = new Intl.DateTimeFormat("nl-NL", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });

async function Inhoud() {
  await connection();
  const g = await vereisRecht("aanvragen");
  if (!g.rechten.includes("gebruikers")) redirect("/beheer?geenrecht=1");
  const [rijen, alleProfessionals] = await Promise.all([prullenbak(), g.rechten.includes("instellingen") ? alleAanbrengers().catch(() => []) : []]);
  const professionals = alleProfessionals.filter((a) => a.verwijderd_op);
  if (!rijen.length && !professionals.length) return <p className="mt-6 rounded-xl border border-line bg-white px-5 py-8 text-ink-soft">De prullenbak is leeg.</p>;
  return (
    <>
      {rijen.length > 0 && (
    <ul className="mt-6 divide-y divide-line rounded-xl border border-line bg-white">
      {rijen.map((r) => {
        const omschrijving = [r.naam, r.voertuig].filter(Boolean).join(", ");
        return (
          <li key={r.sleutel} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
            <div className="min-w-0">
              <p className="break-words font-semibold">
                {r.soort === "verzoek" ? r.naam : <Link href={r.href} className="hover:text-eu hover:underline">{r.naam}</Link>}
              </p>
              <p className="text-sm text-ink-soft">{[r.soortNaam, r.voertuig, `aangemaakt ${datum.format(new Date(r.aangemaakt_op))}`].filter(Boolean).join(" · ")}</p>
              <p className="text-sm text-ink-soft">
                Verwijderd op {datum.format(new Date(r.verwijderd_op!))}
                {r.verwijderd_door && ` door ${r.verwijderd_door}`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <PrullenbakKnop sleutel={r.sleutel} omschrijving={omschrijving} soort={r.soort} actie="terugzetten" />
              <PrullenbakKnop sleutel={r.sleutel} omschrijving={omschrijving} soort={r.soort} actie="definitief" betaald={r.betaald} />
            </div>
          </li>
        );
      })}
    </ul>
      )}
      {professionals.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold">Professionals</h2>
          <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-white">
            {professionals.map((a) => (
              <li key={a.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                <div className="min-w-0">
                  <p className="break-words font-semibold">
                    <Link href={`/beheer/professionals/${a.id}`} className="hover:text-eu hover:underline">{a.kantoor}</Link>
                  </p>
                  <p className="text-sm text-ink-soft">{[a.naam, a.soort, a.email].join(" · ")}</p>
                  <p className="text-sm text-ink-soft">
                    Verwijderd op {datum.format(new Date(a.verwijderd_op!))}
                    {a.verwijderd_door && ` door ${a.verwijderd_door}`}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <PrullenbakKnop sleutel={a.id} omschrijving={`${a.kantoor}, ${a.naam}`} soort="professional" actie="terugzetten" />
                  <PrullenbakKnop sleutel={a.id} omschrijving={`${a.kantoor}, ${a.naam}`} soort="professional" actie="definitief" />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

export default function Page() {
  return (
    <div className="max-w-5xl px-5 pt-8 lg:px-10">
      <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-tight">Prullenbak</h1>
      <p className="mt-2 text-ink-soft">Verwijderde aanvragen en professionals blijven hier staan tot u ze terugzet of definitief verwijdert.</p>
      <Suspense fallback={<p className="mt-6 text-ink-soft">Laden…</p>}>
        <Inhoud />
      </Suspense>
    </div>
  );
}
