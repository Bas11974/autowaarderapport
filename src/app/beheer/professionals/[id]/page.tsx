import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { PrullenbakBlok } from "@/components/beheer/PrullenbakBlok";
import { NotitieFormulier, ProfessionalFormulier } from "@/components/beheer/ProfessionalFormulieren";
import { euroPrecies } from "@/lib/afspraak-kalender";
import { aanbrengerOpId, alleVerzoeken, notitiesVan, PROVISIE_STANDAARD, provisieVan } from "@/lib/opslag";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "Professional", robots: { index: false, follow: false } };

const DIENST = { fysiek: "Taxatie op locatie", uitgebreid: "Uitgebreid rapport", basis: "Online rapport" };
const STATUS = { verstuurd: "Uitgenodigd", geopend: "Geopend door klant", geboekt: "Gegevens ingevuld", uitgevoerd: "Uitgevoerd", geannuleerd: "Geannuleerd" };
const moment = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });

async function Inhoud({ params }: { params: PageProps<"/beheer/professionals/[id]">["params"] }) {
  await connection();
  const g = await vereisRecht("instellingen");
  const { id } = await params;
  const a = await aanbrengerOpId(id).catch(() => null);
  if (!a) notFound();
  const [alle, notities] = await Promise.all([alleVerzoeken().catch(() => []), notitiesVan(a.id).catch(() => [])]);
  const verzoeken = alle.filter((v) => v.aanbrenger_id === a.id && !v.verwijderd_op);
  const uitgevoerd = verzoeken.filter((v) => v.dienst === "fysiek" && v.status === "uitgevoerd").length;

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="min-w-0 break-words font-display text-[clamp(1.8rem,3.5vw,2.5rem)] font-extrabold tracking-tight">{a.kantoor}</h1>
        <span className={`rounded-md px-2 py-0.5 text-sm font-semibold ${a.actief === false ? "bg-alert/10 text-alert" : "bg-ok/15 text-ok"}`}>{a.actief === false ? "Inactief" : "Actief"}</span>
      </div>
      <p className="mt-1 text-lg">
        {a.naam} · {a.soort} ·{" "}
        <a href={`mailto:${a.email}`} className="text-eu underline underline-offset-4">{a.email}</a>
        {a.telefoon && (
          <>
            {" · "}
            <a href={`tel:${a.telefoon.replace(/[^\d+]/g, "")}`} className="text-eu underline underline-offset-4">{a.telefoon}</a>
          </>
        )}
      </p>
      {a.aangemaakt_op && <p className="text-sm text-ink-soft">Aangemeld op {moment.format(new Date(a.aangemaakt_op))}</p>}

      <dl className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
        {[
          ["Uitgenodigde klanten", String(verzoeken.length)],
          ["Uitgevoerde taxaties op locatie", String(uitgevoerd)],
          ["Opgebouwde provisie", euroPrecies(uitgevoerd * provisieVan(a))],
        ].map(([k, w]) => (
          <div key={k} className="bg-white px-5 py-4">
            <dt className="text-sm text-ink-soft">{k}</dt>
            <dd className="font-display text-2xl font-bold">{w}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid items-start gap-6 xl:grid-cols-[1.3fr_1fr]">
        <ProfessionalFormulier a={a} standaard={PROVISIE_STANDAARD} />
        <div className="space-y-6">
          <section className="rounded-xl border border-line bg-white p-5">
            <h2 className="mb-3 font-display text-xl font-bold">Gespreksnotities</h2>
            <NotitieFormulier id={a.id} />
            {notities.length > 0 && (
              <ul className="mt-5 divide-y divide-line border-t border-line">
                {notities.map((n) => (
                  <li key={n.id} className="py-3">
                    <p className="text-sm text-ink-soft">
                      {moment.format(new Date(n.aangemaakt_op))} · {n.auteur}
                    </p>
                    <p className="mt-1 whitespace-pre-line break-words">{n.tekst}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
          <section className="rounded-xl border border-line bg-white p-5">
            <h2 className="font-display text-xl font-bold">Klanten van deze professional</h2>
            {verzoeken.length === 0 ? (
              <p className="mt-2 text-ink-soft">Nog geen klanten uitgenodigd.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line">
                {verzoeken.map((v) => (
                  <li key={v.id} className="py-3">
                    <Link href={`/beheer/professionals#verzoek-${v.id}`} className="font-semibold hover:text-eu hover:underline">{v.klant_naam}</Link>
                    <p className="text-sm text-ink-soft">{[DIENST[v.dienst], v.kenteken, STATUS[v.status], moment.format(new Date(v.aangemaakt_op))].filter(Boolean).join(" · ")}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
      <PrullenbakBlok sleutel={a.id} omschrijving={`${a.kantoor}, ${a.naam}`} soort="professional" verwijderdOp={a.verwijderd_op} verwijderdDoor={a.verwijderd_door} magVerwijderen={g.rechten.includes("gebruikers")} />
    </>
  );
}

export default function Page(props: PageProps<"/beheer/professionals/[id]">) {
  return (
    <div className="px-5 pt-8 lg:px-10">
      <Link href="/beheer/professionals" className="text-eu underline underline-offset-4">Terug naar professionals</Link>
      <div className="mt-3">
        <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
          <Inhoud params={props.params} />
        </Suspense>
      </div>
    </div>
  );
}
