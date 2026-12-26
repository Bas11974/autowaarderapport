import { HerkomstRegel } from "@/components/beheer/HerkomstRegel";
import { MetLogboek } from "@/components/beheer/MetLogboek";
import { logVan } from "@/lib/dossier-log";
import type { Metadata } from "next";
import { kmUitAntwoorden } from "@/lib/tellerstand";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { haalAutotelexOp, maakFactuurActie, markeerBetaaldActie } from "@/app/acties";
import { factuurInMoneybird, moneybirdActief, PRIJS } from "@/lib/moneybird";
import { MeldingBlok } from "@/components/beheer/MeldingBlok";
import { PrullenbakBlok } from "@/components/beheer/PrullenbakBlok";
import { AntwoordVeld } from "@/components/AntwoordVeld";
import { BeheerFotos } from "@/components/BeheerFotos";
import { BeoordelingFormulier } from "@/components/BeoordelingFormulier";
import { advertentieLezenActief } from "@/lib/advertentie-lezen";
import { autotelexBeschikbaar } from "@/lib/autotelex";
import { marktwaardeBeschikbaar } from "@/lib/autokopen-marktwaarde";
import { MarktwaardeTest } from "@/components/MarktwaardeTest";
import { haalTellerstand, rdwOviUrl } from "@/lib/rdw";
import { euro } from "@/lib/euro";
import { euroPrecies } from "@/lib/afspraak-kalender";
import { dossierOpId, fotosVan } from "@/lib/opslag";
import { vereisRecht } from "@/lib/sessie";
import { ADVERTENTIE, adresVan, FOTOS, naamVan, PRODUCT_NAAM, vragenVoor, zichtbaar } from "@/lib/vragenlijst";

export const metadata: Metadata = { title: "Dossier beoordelen", robots: { index: false, follow: false } };

const STATUS = { open: "Klant vult in", ingediend: "Te beoordelen", meer_info: "Wacht op aanvulling", goedgekeurd: "Goedgekeurd", geannuleerd: "Geannuleerd" };

async function Inhoud({ params }: { params: PageProps<"/beheer/dossiers/[id]">["params"] }) {
  await connection();
  const g = await vereisRecht("rapporten");
  const { id } = await params;
  const d = await dossierOpId(id).catch(() => null);
  if (!d) notFound();
  const [fotos, log, teller] = await Promise.all([fotosVan(d.id), logVan(d), d.voertuig.kenteken ? haalTellerstand(d.voertuig.kenteken) : Promise.resolve(null)]);
  const leeftijd = d.voertuig.bouwjaar ? 2026 - d.voertuig.bouwjaar : null;

  return (
    <MetLogboek dossierId={d.id} regels={log.regels} actief={log.actief}>
      <Link href="/beheer" className="text-eu underline underline-offset-4">
        Terug naar beheer
      </Link>
      <p className="mt-6 text-ink-soft">
        {PRODUCT_NAAM[d.product]} · {STATUS[d.status]}
      </p>
      <p className="text-lg">
        {naamVan(d.antwoorden) || "Naam nog niet ingevuld"} · <a href={`mailto:${d.email}`} className="text-eu underline underline-offset-4">{d.email}</a>
        {d.antwoorden.telefoon && (
          <>
            {" · "}
            <a href={`tel:${d.antwoorden.telefoon.replace(/[^\d+]/g, "")}`} className="text-eu underline underline-offset-4">
              {d.antwoorden.telefoon}
            </a>
          </>
        )}
      </p>
      {adresVan(d.antwoorden) && <p className="text-ink-soft">{adresVan(d.antwoorden)}</p>}
      {d.herkomst && <HerkomstRegel h={d.herkomst} />}
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">
        {d.voertuig.merk} {d.voertuig.model}
      </h1>
      <p className="text-lg">
        {[d.voertuig.kenteken, d.voertuig.bouwjaar && `bouwjaar ${d.voertuig.bouwjaar}`, leeftijd !== null && `${leeftijd} jaar`, d.voertuig.bron === "handmatig" && "zelf ingevuld, niet via RDW"]
          .filter(Boolean)
          .join(" · ")}
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section aria-labelledby="antw">
          <h2 id="antw" className="font-display text-2xl font-bold">
            Antwoorden
          </h2>
          <p className="mt-1 text-sm text-ink-soft">Met het potlood past u een antwoord aan of vult u het aan. Wat de klant had ingevuld, blijft zichtbaar.</p>
          <div className="mt-4 rounded-lg border border-line bg-white px-5 py-4">
            <h3 className="font-semibold">Voertuig</h3>
            <dl className="mt-2 space-y-3">
              {(
                [
                  ["merk", "Merk"],
                  ["model", "Model"],
                  ["kenteken", "Kenteken"],
                  ["bouwjaar", "Bouwjaar"],
                ] as const
              ).map(([k, label]) => (
                <AntwoordVeld key={k} dossierId={d.id} veld={`voertuig.${k}`} label={label} waarde={d.voertuig[k] != null ? String(d.voertuig[k]) : ""} soort={k === "bouwjaar" ? "getal" : "tekst"} />
              ))}
            </dl>
          </div>
          {vragenVoor(d.product).map((o) => (
            <div key={o.id} className="mt-4 rounded-lg border border-line bg-white px-5 py-4">
              <h3 className="font-semibold">{o.titel}</h3>
              <dl className="mt-2 space-y-3">
                {o.vragen
                  .filter((v) => zichtbaar(v.id, d.antwoorden) || d.antwoorden[v.id])
                  .map((v) => (
                    <AntwoordVeld
                      key={v.id}
                      dossierId={d.id}
                      veld={v.id}
                      label={v.vraag}
                      waarde={d.antwoorden[v.id]}
                      soort={v.soort}
                      eenheid={v.id === "kilometerstand" ? (d.antwoorden.kilometerstand_eenheid ?? "km") : undefined}
                      opties={v.soort === "keuze" ? v.opties : undefined}
                      origineel={`_orig_${v.id}` in d.antwoorden ? d.antwoorden[`_orig_${v.id}`] : undefined}
                    />
                  ))}
              </dl>
            </div>
          ))}
        </section>

        <section aria-labelledby="fotos">
          <h2 id="fotos" className="font-display text-2xl font-bold">
            Foto&apos;s ({fotos.filter((f) => f.soort !== ADVERTENTIE).length})
          </h2>
          <BeheerFotos
            dossierId={d.id}
            fotos={fotos
              .filter((f) => f.soort !== ADVERTENTIE)
              .map((f) => ({ id: f.id, soort: f.soort, label: FOTOS.find((x) => x.id === f.soort)?.label ?? f.soort }))}
            soorten={FOTOS.map((f) => ({ id: f.id, label: f.label }))}
          />
        </section>
      </div>

      <section className="mt-10 rounded-lg border border-line bg-white px-6 py-5" aria-labelledby="betaling">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="betaling" className="font-display text-2xl font-bold">
            Betaling
          </h2>
          <div className="flex flex-wrap gap-2">
            {moneybirdActief() && !d.betaling && d.status !== "open" && (
              <form action={maakFactuurActie}>
                <input type="hidden" name="id" value={d.id} />
                <button type="submit" className="rounded-md border-2 border-ink px-4 py-2 font-semibold hover:bg-mist">
                  Factuur maken en versturen
                </button>
              </form>
            )}
            {d.betaling?.status === "open" && (
              <form action={markeerBetaaldActie}>
                <input type="hidden" name="id" value={d.id} />
                <button type="submit" className="rounded-md border-2 border-ink px-4 py-2 font-semibold hover:bg-mist">
                  Markeer als betaald
                </button>
              </form>
            )}
          </div>
        </div>
        <p className="mt-2 text-ink-soft">
          {!d.betaling
            ? moneybirdActief()
              ? d.status === "open"
                ? `De factuur van ${euro(PRIJS[d.product])} wordt verstuurd zodra de klant het dossier indient.`
                : "Er is nog geen factuur. Het rapport wordt zonder betaling vrijgegeven."
              : "Moneybird is nog niet gekoppeld. Het rapport wordt zonder betaling vrijgegeven."
            : d.betaling.status === "betaald"
              ? `Betaald${d.betaling.korting ? ` (${euroPrecies(d.betaling.bedrag ?? 0)} met kortingscode)` : ""}${d.betaling.via === "mollie" && !d.betaling.handmatig ? " via iDEAL" : ""}${d.betaling.betaaldOp ? ` op ${new Date(d.betaling.betaaldOp).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam" })}` : ""}${d.betaling.handmatig ? ", handmatig bevestigd" : ""}${d.betaling.factuurNummer ? `, factuur ${d.betaling.factuurNummer}` : ""}.`
              : d.betaling.via === "mollie"
                ? `De klant heeft de betaling van ${euroPrecies(d.betaling.bedrag ?? 0)} via iDEAL nog niet afgerond. Wacht met beoordelen tot er betaald is; de klant krijgt het rapport pas na betaling.`
                : `Factuur${d.betaling.factuurNummer ? ` ${d.betaling.factuurNummer}` : ""} van ${euroPrecies(d.betaling.bedrag ?? 0)} staat open. De klant krijgt het rapport pas na betaling, ook als u al heeft ondertekend.`}
          {d.betaling?.factuurId && (
            <>
              {" "}
              <a href={factuurInMoneybird(d.betaling.factuurId)} target="_blank" rel="noopener" className="text-eu underline underline-offset-4">
                Bekijk in Moneybird
              </a>
            </>
          )}
        </p>
      </section>

      <section className="mt-10 rounded-lg border border-line bg-white px-6 py-5" aria-labelledby="tellerstand">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="tellerstand" className="font-display text-2xl font-bold">
            Tellerstandoordeel RDW
          </h2>
          {d.voertuig.kenteken && (
            <a href={rdwOviUrl(d.voertuig.kenteken)} target="_blank" rel="noopener noreferrer" className="text-eu underline underline-offset-4">
              Bekijk bij de RDW
            </a>
          )}
        </div>
        {!d.voertuig.kenteken ? (
          <p className="mt-2 text-ink-soft">Geen Nederlands kenteken, dus geen oordeel van de RDW.</p>
        ) : teller ? (
          <div className="mt-2">
            <p className={`text-lg font-semibold ${teller.oordeel === "Onlogisch" ? "text-red-700" : teller.oordeel === "Logisch" ? "text-ok" : ""}`}>
              {teller.oordeel}
              {teller.jaar ? <span className="font-normal text-ink-soft"> · laatste registratie {teller.jaar}</span> : null}
            </p>
            {teller.toelichting && <p className="mt-1 text-ink-soft">{teller.toelichting}</p>}
            <p className="mt-2 text-sm text-ink-soft">Komt automatisch in het rapport, onder de tellerstand.</p>
          </div>
        ) : (
          <p className="mt-2 text-ink-soft">De RDW gaf geen oordeel terug. Controleer het via de link.</p>
        )}
      </section>

      {marktwaardeBeschikbaar() && d.voertuig.kenteken && (
        <section className="mt-10 rounded-lg border border-line bg-white px-6 py-5" aria-labelledby="marktwaarde">
          <h2 id="marktwaarde" className="font-display text-2xl font-bold">
            Marktwaarde (autokopen.nl)
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            Voorstel voor verkoopadvies-, handels- en inruilprijs op basis van de marktwaarde, gecorrigeerd voor bouwjaar en kilometerstand. Neem over wat u in het rapport wilt
            tonen; staat en onderhoud weegt u zelf mee. Percentages staan bij Beheer, Waardes.
          </p>
          <MarktwaardeTest kenteken={d.voertuig.kenteken} km={kmUitAntwoorden(d.antwoorden ?? {}) || d.kilometerstand || null} knop="Marktwaarde ophalen" />
        </section>
      )}

      {(autotelexBeschikbaar() || d.autotelex) && (
      <section className="mt-10 rounded-lg border border-line bg-white px-6 py-5" aria-labelledby="autotelex">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="autotelex" className="font-display text-2xl font-bold">
            Autotelex
          </h2>
          {autotelexBeschikbaar() && d.voertuig.kenteken ? (
            <form action={haalAutotelexOp}>
              <input type="hidden" name="id" value={d.id} />
              <button type="submit" className="rounded-md border-2 border-ink px-4 py-2 font-semibold hover:bg-mist">
                {d.autotelex ? "Opnieuw ophalen" : "Gegevens ophalen"}
              </button>
            </form>
          ) : (
            <p className="text-sm text-ink-soft">{d.voertuig.kenteken ? "Koppeling nog niet ingesteld in Vercel." : "Geen Nederlands kenteken, dus niet op te halen."}</p>
          )}
        </div>
        {d.autotelex && (
          <div className="mt-4 grid gap-6 md:grid-cols-3">
            <dl className="space-y-1 text-sm">
              {(
                [
                  ["Uitvoering", [d.autotelex.merk, d.autotelex.model, d.autotelex.uitvoering].filter(Boolean).join(" ")],
                  ["Eerste toelating", d.autotelex.datumEersteToelating],
                  ["Nieuwprijs", euro(d.autotelex.nieuwprijs)],
                  ["Inruilbod", euro(d.autotelex.inruilbod)],
                  ["Verwachte verkoopprijs", euro(d.autotelex.verwachteVerkoopprijs)],
                  ["APK tot", d.autotelex.apkTot],
                ] as [string, string | undefined][]
              )
                .filter(([, w]) => w)
                .map(([k, w]) => (
                  <div key={k} className="flex justify-between gap-3">
                    <dt className="text-ink-soft">{k}</dt>
                    <dd className="text-right font-medium">{w}</dd>
                  </div>
                ))}
              {d.autotelex.restwaarden.map((r) => (
                <div key={r.naam} className="flex justify-between gap-3">
                  <dt className="text-ink-soft">{r.naam}</dt>
                  <dd className="font-medium">{euro(r.waarde)}</dd>
                </div>
              ))}
            </dl>
            <div className="text-sm">
              <p className="font-semibold">Eigenaren ({d.autotelex.eigenaren.length})</p>
              <ul className="mt-1 space-y-0.5">
                {d.autotelex.eigenaren.map((e, i) => (
                  <li key={i}>
                    {e.datum} · {e.type ?? "onbekend"}
                    {e.dagen ? ` · ${e.dagen} dagen` : ""}
                    {e.info ? ` · ${e.info}` : ""}
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-sm">
              <p className="font-semibold">Tellerstand: {d.autotelex.tellerstand?.oordeel ?? "geen oordeel"}</p>
              <ul className="mt-1 space-y-0.5">
                {d.autotelex.tellerstand?.registraties.map((r, i) => (
                  <li key={i}>
                    {r.datum} · {r.km.toLocaleString("nl-NL")} km
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {d.autotelex && <p className="mt-3 text-xs text-ink-soft">Opgehaald op {d.autotelex.opgehaaldOp.slice(0, 10)}. Neem over wat u in het rapport wilt tonen.</p>}
      </section>
      )}

      <section className="mt-10" aria-labelledby="beoordeling">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="beoordeling" className="font-display text-2xl font-bold">
            Beoordeling
          </h2>
          <a href={`/api/rapport/${d.token}`} target="_blank" rel="noopener" className="text-eu underline underline-offset-4">
            {d.status === "goedgekeurd" ? "Bekijk het rapport (pdf)" : d.waarde ? "Voorbeeld van het concept (pdf)" : "Voorbeeld van het rapport (pdf)"}
          </a>
        </div>
        {d.status === "goedgekeurd" && d.waarde ? (
          <p className="mt-3">
            Ondertekend door {d.beoordeeld_door}: {d.waarde.soortWaarde?.toLowerCase() ?? "waarde"} {euro(d.waarde.economisch)}.
            {d.waarde.ondertekend && ` Controlecode ${d.waarde.ondertekend.code}.`}
          </p>
        ) : d.verwijderd_op ? (
          <p className="mt-3 text-ink-soft">Zet het dossier eerst terug uit de prullenbak om het te beoordelen.</p>
        ) : d.status === "ingediend" ? (
          <div className="mt-4">
            <BeoordelingFormulier id={d.id} antwoorden={d.antwoorden} merk={d.voertuig.merk} model={d.voertuig.model} bouwjaar={d.voertuig.bouwjaar} bestaand={d.waarde} taxateur={d.beoordeeld_door} rapportUrl={`/api/rapport/${d.token}`} lezen={advertentieLezenActief()} />
          </div>
        ) : (
          <p className="mt-3 text-ink-soft">
            {d.status === "meer_info" ? `Gevraagde aanvulling: ${d.bericht}` : "Beoordelen kan zodra de klant het dossier heeft ingediend."}
          </p>
        )}
      </section>
      {!d.verwijderd_op && d.status !== "open" && <MeldingBlok sleutel={`dossier:${d.id}`} />}
      <PrullenbakBlok sleutel={`dossier:${d.id}`} omschrijving={`${naamVan(d.antwoorden, false) || d.email}, ${d.voertuig.merk} ${d.voertuig.model}`} soort="dossier" verwijderdOp={d.verwijderd_op} verwijderdDoor={d.verwijderd_door} magVerwijderen={g.rechten.includes("aanvragen") && g.rechten.includes("gebruikers")} betaald={d.betaling?.status === "betaald"} />
    </MetLogboek>
  );
}

export default function Page(props: PageProps<"/beheer/dossiers/[id]">) {
  return (
    <Suspense fallback={<p className="mx-auto max-w-6xl px-5 pt-12 text-ink-soft">Laden…</p>}>
      <Inhoud params={props.params} />
    </Suspense>
  );
}
