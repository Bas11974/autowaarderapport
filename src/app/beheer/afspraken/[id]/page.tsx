import { HerkomstRegel } from "@/components/beheer/HerkomstRegel";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { stuurPlannerOpnieuw } from "@/app/beheer/acties";
import { MeldingBlok } from "@/components/beheer/MeldingBlok";
import { PrullenbakBlok } from "@/components/beheer/PrullenbakBlok";
import { PlanFormulier } from "@/components/beheer/BeheerFormulieren";
import { DAGDEEL_NAAM, datumVoluit, euroPrecies, kalender } from "@/lib/afspraak-kalender";
import { adresTekst, afspraaknummer, AFSPRAAK_STATUS_NAAM, afspraakOpId, autoVan } from "@/lib/afspraken";
import { alleGebruikers } from "@/lib/gebruikers";
import { contactSleutel } from "@/lib/overzicht";
import { basisUrl, vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "Afspraak", robots: { index: false, follow: false } };

const moment = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });
const wanneer = (iso?: string | null) => (iso ? moment.format(new Date(iso)) : "");

function Rij({ k, children }: { k: string; children: React.ReactNode }) {
  if (!children) return null;
  return (
    <div className="grid grid-cols-[9rem_1fr] gap-3 py-2">
      <dt className="text-ink-soft">{k}</dt>
      <dd className="whitespace-pre-line">{children}</dd>
    </div>
  );
}

async function Inhoud({ params, searchParams }: { params: PageProps<"/beheer/afspraken/[id]">["params"]; searchParams: PageProps<"/beheer/afspraken/[id]">["searchParams"] }) {
  await connection();
  const g = await vereisRecht("aanvragen");
  const { id } = await params;
  const sp = await searchParams;
  const a = await afspraakOpId(id).catch(() => null);
  if (!a) notFound();
  const gebruikers = (await alleGebruikers()).filter((x) => x.actief).map((x) => ({ email: x.email, naam: x.naam }));
  const prijzen = Object.fromEntries(kalender().filter((d) => d.prijs !== null).map((d) => [d.datum, d.prijs!]));
  const plannerUrl = `${await basisUrl()}/afspraak/${a.token}`;

  return (
    <>
      <p className="text-ink-soft">
        {afspraaknummer(a)} · aangemaakt {wanneer(a.aangemaakt_op)}
      </p>
      {a.herkomst && <HerkomstRegel h={a.herkomst} />}
      <h1 className="font-display text-[clamp(1.8rem,3.5vw,2.5rem)] font-extrabold tracking-tight">{a.naam}</h1>
      <p className="text-lg">
        Taxatie op locatie · {autoVan(a)}
        {a.extra_voertuigen.length > 0 && ` + ${a.extra_voertuigen.length} extra`} ·{" "}
        <span className="rounded-md bg-plate/40 px-2 py-0.5 font-semibold">{AFSPRAAK_STATUS_NAAM[a.status]}</span>
      </p>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_1.2fr]">
        <section className="rounded-xl border border-line bg-white p-5">
          <h2 className="font-display text-xl font-bold">Aanvraag van de klant</h2>
          <dl className="mt-3 divide-y divide-mist">
            <Rij k="Contact">
              <Link href={`/beheer/contacten/${contactSleutel(a.email)}`} className="font-semibold text-eu underline underline-offset-4">
                {a.naam}
              </Link>
              {"\n"}
              <a href={`tel:${a.telefoon.replace(/[^\d+]/g, "")}`} className="underline">
                {a.telefoon}
              </a>
              {"\n"}
              <a href={`mailto:${a.email}`} className="underline">
                {a.email}
              </a>
            </Rij>
            <Rij k="Voorkeur">{a.voorkeur_datum ? `${datumVoluit(a.voorkeur_datum)}${a.voorkeur_dagdeel ? `\n${DAGDEEL_NAAM[a.voorkeur_dagdeel]}` : ""}` : "Nog niet gekozen"}</Rij>
            <Rij k="Adres klant">{adresTekst(a.adres) || a.woonplaats}</Rij>
            <Rij k="Taxatieadres">{a.taxatie_adres ? adresTekst(a.taxatie_adres) : a.adres ? "Zelfde als adres klant" : ""}</Rij>
            <Rij k="Voertuigen">
              {[
                `1. ${autoVan(a)}${a.prijs != null ? ` (${euroPrecies(Number(a.prijs))})` : ""}`,
                ...a.extra_voertuigen.map((x, i) => `${i + 2}. ${[x.omschrijving, x.kenteken].filter(Boolean).join(" ")} (${euroPrecies(x.prijs)}, 10% korting)`),
              ].join("\n")}
            </Rij>
            <Rij k="Totaal">{a.totaal != null ? `${euroPrecies(Number(a.totaal))} incl. btw` : ""}</Rij>
            <Rij k="Toelichting">{a.toelichting}</Rij>
          </dl>
          {a.status === "open" && (
            <form action={stuurPlannerOpnieuw} className="mt-4 rounded-md bg-mist/60 p-3 text-sm">
              <input type="hidden" name="id" value={a.id} />
              <p>De klant heeft nog geen datum gekozen. Plannerlink: <a href={plannerUrl} target="_blank" rel="noopener noreferrer" className="break-all font-mono text-xs text-eu underline underline-offset-2">{plannerUrl}</a></p>
              <button type="submit" className="mt-2 font-semibold text-eu underline underline-offset-4">
                Plannerlink opnieuw mailen
              </button>
              {sp.verstuurd && <span className="ml-3 text-ok">Verstuurd naar {a.email}.</span>}
              {sp.mailfout && <span className="ml-3 text-red-700">Niet verstuurd: {sp.mailfout}</span>}
            </form>
          )}
        </section>

        <section className="rounded-xl border border-line bg-white p-5">
          <h2 className="font-display text-xl font-bold">Inplannen</h2>
          <p className="mb-4 text-sm text-ink-soft">
            Stel datum en tijdblok in en stuur de bevestiging. De klant krijgt daarna automatisch een herinnering een dag en drie uur van tevoren.
          </p>
          <PlanFormulier
            gebruikers={gebruikers}
            prijzen={prijzen}
            w={{
              id: a.id,
              status: a.status,
              datum: a.datum ?? a.voorkeur_datum ?? "",
              tijd_van: a.tijd_van ?? "",
              tijd_tot: a.tijd_tot ?? "",
              totaal: a.totaal != null ? String(a.totaal).replace(".", ",") : "",
              eigenaar: a.eigenaar ?? "",
              notities_intern: a.notities_intern ?? "",
              dagdeel: a.voorkeur_dagdeel ?? "",
            }}
          />
          <dl className="mt-6 divide-y divide-mist border-t border-line pt-3 text-sm">
            <Rij k="Datum gekozen">{wanneer(a.aangevraagd_op)}</Rij>
            <Rij k="Bevestiging">{wanneer(a.bevestigd_op)}</Rij>
            <Rij k="Herinnering dag">{wanneer(a.herinnering_dag_op)}</Rij>
            <Rij k="Herinnering 3 uur">{wanneer(a.herinnering_uur_op)}</Rij>
          </dl>
        </section>
      </div>
      {!a.verwijderd_op && <MeldingBlok sleutel={`afspraak:${a.id}`} />}
      <PrullenbakBlok sleutel={`afspraak:${a.id}`} omschrijving={`${a.naam}, ${autoVan(a)}`} soort="afspraak" verwijderdOp={a.verwijderd_op} verwijderdDoor={a.verwijderd_door} magVerwijderen={g.rechten.includes("gebruikers")} betaald={false} />
    </>
  );
}

export default function Page(props: PageProps<"/beheer/afspraken/[id]">) {
  return (
    <div className="px-5 pt-8 lg:px-10">
      <Link href="/beheer/aanvragen" className="text-eu underline underline-offset-4">
        Terug naar aanvragen
      </Link>
      <div className="mt-3">
        <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
          <Inhoud params={props.params} searchParams={props.searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
