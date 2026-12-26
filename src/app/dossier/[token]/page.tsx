import { MeetBijTonen } from "@/components/Meting";
import type { Metadata } from "next";
import { tellerTekst } from "@/lib/tellerstand";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { DossierFormulier } from "@/components/DossierFormulier";
import { euro } from "@/lib/euro";
import { euroPrecies } from "@/lib/afspraak-kalender";
import { dossiernummer, dossierOpToken, fotosVan } from "@/lib/opslag";
import { ADVERTENTIE, naamVan, PRODUCT_NAAM } from "@/lib/vragenlijst";
import { wachtOpBetaling } from "@/lib/moneybird";
import { haalBetaling, mollieActief } from "@/lib/mollie";
import { verwerkBetaling } from "@/lib/rapport-versturen";
import { BetaalKnop } from "@/components/BetaalKnop";

export const metadata: Metadata = { title: "Uw waarderapport", robots: { index: false, follow: false } };

const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Amsterdam" });

async function Inhoud({ params, searchParams }: { params: PageProps<"/dossier/[token]">["params"]; searchParams: PageProps<"/dossier/[token]">["searchParams"] }) {
  await connection();
  const [{ token }, sp] = await Promise.all([params, searchParams]);
  let d = await dossierOpToken(token).catch(() => null);
  if (!d) notFound();
  // Terug van Mollie: status meteen zelf nagaan, zodat de klant niet op de webhook hoeft te wachten.
  let mollieStatus: string | null = null;
  if (sp.betaling === "terug" && mollieActief() && d.betaling?.via === "mollie" && d.betaling.status !== "betaald" && d.betaling.mollieId) {
    const p = await haalBetaling(d.betaling.mollieId).catch(() => null);
    mollieStatus = p?.status ?? null;
    if (p?.status === "paid") {
      await verwerkBetaling(d, false, p.paidAt).catch((e) => console.error("[mollie] verwerken bij terugkeer mislukt", e));
      d = (await dossierOpToken(token).catch(() => null)) ?? d;
    }
  }
  const fotos = (await fotosVan(d.id)).filter((f) => f.soort !== ADVERTENTIE);
  const auto = `${d.voertuig.merk} ${d.voertuig.model}`;
  const onbetaald = wachtOpBetaling(d);
  const bedragTekst = d.betaling?.bedrag ? ` van ${euroPrecies(d.betaling.bedrag)} (incl. btw)` : "";
  const betaalKnop = d.betaling?.via === "mollie" ? (
    <BetaalKnop token={d.token} label={`Betaal${bedragTekst} met iDEAL`} />
  ) : d.betaling?.url ? (
    <a
      href={d.betaling.url}
      target="_blank"
      rel="noopener"
      className="mt-5 inline-block rounded-md bg-ink px-7 py-3.5 text-lg font-semibold text-white hover:bg-ink/90"
    >
      Betaal de factuur{bedragTekst}
    </a>
  ) : null;

  const bedragEx = Math.round(((d.betaling?.bedrag ?? 0) / 1.21) * 100) / 100;
  return (
    <>
      {sp.betaling === "terug" && d.betaling?.status === "betaald" && (
        <MeetBijTonen
          gebeurtenis="purchase"
          sleutel={dossiernummer(d)}
          gegevens={{ transaction_id: dossiernummer(d), value: bedragEx, currency: "EUR", product: d.product, items: [{ item_id: d.product, item_name: PRODUCT_NAAM[d.product], price: bedragEx, quantity: 1 }] }}
        />
      )}
      {sp.betaling === "terug" && mollieStatus && ["canceled", "expired", "failed"].includes(mollieStatus) && <MeetBijTonen gebeurtenis="betaling_mislukt" gegevens={{ product: d.product, reden: mollieStatus }} />}
      {sp.betaling === "terug" && d.betaling?.status === "betaald" && (
        <p role="status" className="mb-6 rounded-md border border-ok/40 bg-white px-4 py-3">
          Dank u wel, uw betaling is ontvangen. U ontvangt de factuur per e-mail.
        </p>
      )}
      {sp.betaling === "terug" && mollieStatus && ["canceled", "expired", "failed"].includes(mollieStatus) && (
        <p role="alert" className="mb-6 rounded-md border border-alert/40 bg-white px-4 py-3 text-alert">
          De betaling is niet gelukt of afgebroken. Er is niets afgeschreven. U kunt hieronder opnieuw betalen.
        </p>
      )}
      {sp.betaling === "terug" && mollieStatus && ["open", "pending"].includes(mollieStatus) && (
        <p role="status" className="mb-6 rounded-md border border-line bg-white px-4 py-3">
          Uw betaling wordt nog verwerkt. Ververs deze pagina over een minuut.
        </p>
      )}
      <p className="text-ink-soft">
        {PRODUCT_NAAM[d.product]}
        {d.voertuig.kenteken && ` · ${d.voertuig.kenteken}`}
        {d.voertuig.bouwjaar && ` · ${d.voertuig.bouwjaar}`}
      </p>
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">{auto}</h1>

      {(d.status === "open" || d.status === "meer_info") && (
        <div className="mt-8">
          <DossierFormulier
            token={d.token}
            product={d.product}
            begin={d.antwoorden ?? {}}
            beginFotos={fotos.map((f) => ({ id: f.id, soort: f.soort }))}
            bericht={d.status === "meer_info" ? d.bericht : null}
          />
        </div>
      )}

      {d.status === "ingediend" && (
        <div role="status" className="mt-8 rounded-lg border border-ok/40 bg-white px-6 py-6">
          <h2 className="font-display text-2xl font-bold">Uw gegevens zijn ingediend</h2>
          <p className="mt-2 text-ink-soft">
            Ingediend op {d.ingediend_op ? datum.format(new Date(d.ingediend_op)) : "onbekend"}, met {fotos.length} foto&apos;s. De beoordelaar beoordeelt uw
            auto. Heeft de beoordelaar nog een vraag, dan ontvangt u een e-mail of wordt u gebeld.
          </p>
          {onbetaald && (
            <>
              <p className="mt-3 text-ink-soft">
                {d.betaling?.via === "mollie"
                  ? "Uw betaling is nog niet binnen. De beoordelaar gaat aan de slag zodra u heeft betaald; daarna ontvangt u de factuur per e-mail."
                  : "U heeft de factuur per e-mail ontvangen. Het rapport ontvangt u zodra de beoordelaar klaar is en uw betaling binnen is. U kunt nu al betalen."}
              </p>
              {betaalKnop}
            </>
          )}
        </div>
      )}

      {d.status === "goedgekeurd" && d.waarde && onbetaald && (
        <div role="status" className="mt-8 rounded-lg border border-ok/40 bg-white px-6 py-6">
          <h2 className="font-display text-2xl font-bold">Uw rapport is klaar</h2>
          <p className="mt-2 text-ink-soft">
            De beoordelaar heeft het rapport ondertekend. Zodra uw betaling binnen is, ziet u hier de waarde en ontvangt u het rapport per e-mail. Heeft u al
            betaald, dan kan het enkele minuten duren voordat dit is verwerkt.
          </p>
          {betaalKnop}
        </div>
      )}

      {d.status === "goedgekeurd" && d.waarde && !onbetaald && (
        <section className="mt-8 rounded-lg border border-line bg-white px-6 py-6">
          <h2 className="font-display text-2xl font-bold">De waarde van uw auto</h2>
          {naamVan(d.antwoorden, false) && (
            <p className="mt-1 text-ink-soft">
              Opgesteld voor {naamVan(d.antwoorden)}
              {d.voertuig.kenteken && `, kenteken ${d.voertuig.kenteken}`}
            </p>
          )}
          <dl className="mt-4 divide-y divide-mist">
            {(
              [
                [d.waarde.soortWaarde ?? "Waarde in het economisch verkeer", d.waarde.economisch],
                ["Verkoopadviesprijs", d.waarde.verkoopadvies],
                ["Handelswaarde", d.waarde.handel],
                ["Inruilwaarde", d.waarde.inruil],
              ] as [string, number | undefined][]
            )
              .filter(([, w]) => w)
              .map(([k, w], i) => (
                <div key={k} className="flex items-baseline justify-between gap-4 py-3">
                  <dt>{k}</dt>
                  <dd className={`font-display font-bold ${i === 0 ? "text-3xl" : "text-xl"}`}>{euro(w)}</dd>
                </div>
              ))}
          </dl>
          {d.waarde.toelichting && <p className="mt-4 whitespace-pre-line">{d.waarde.toelichting}</p>}
          {(d.waarde.eigenaren || d.waarde.tellerstand || d.waarde.historie) && (
            <>
              <h3 className="mt-6 font-display text-lg font-bold">Voertuighistorie</h3>
              <dl className="mt-2 divide-y divide-mist">
                {(
                  [
                    ["Aantal eigenaren", d.waarde.eigenaren],
                    ["Tellerstandoordeel RDW", d.waarde.tellerstand],
                    ["Bijzonderheden", d.waarde.historie],
                  ] as [string, string | undefined][]
                )
                  .filter(([, w]) => w)
                  .map(([k, w]) => (
                    <div key={k} className="flex justify-between gap-4 py-2">
                      <dt className="text-ink-soft">{k}</dt>
                      <dd className="text-right">{w}</dd>
                    </div>
                  ))}
              </dl>
            </>
          )}
          <a
            href={`/api/rapport/${d.token}?download`}
            className="mt-6 inline-block rounded-md bg-ink px-7 py-3.5 text-lg font-semibold text-white hover:bg-ink/90"
          >
            Download het rapport (pdf)
          </a>
          <p className="mt-5 text-sm text-ink-soft">
            Beoordeeld {d.beoordeeld_door ? `door ${d.beoordeeld_door} ` : ""}
            {d.beoordeeld_op ? `op ${datum.format(new Date(d.beoordeeld_op))}` : ""}. Peildatum: de datum van beoordeling, bij een kilometerstand van{" "}
            {d.antwoorden.kilometerstand ? tellerTekst(Number(d.antwoorden.kilometerstand), d.antwoorden.kilometerstand_eenheid) : "onbekend"}.
          </p>
        </section>
      )}

      {d.status === "geannuleerd" && (
        <p className="mt-8 rounded-lg border border-line bg-white px-6 py-5">Deze aanvraag is geannuleerd. Heeft u vragen? Mail naar info@autowaarderapport.nl.</p>
      )}
    </>
  );
}

export default function Page(props: PageProps<"/dossier/[token]">) {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-12">
      <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
        <Inhoud params={props.params} searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
