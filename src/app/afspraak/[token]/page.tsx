import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { AfspraakPlanner } from "@/components/AfspraakPlanner";
import { DAGDEEL_NAAM, datumVoluit, euroPrecies, kalender } from "@/lib/afspraak-kalender";
import { adresTekst, afspraakOpToken, autoVan, locatieVan } from "@/lib/afspraken";

export const metadata: Metadata = { title: "Uw afspraak compleet maken", robots: { index: false, follow: false } };

async function Inhoud({ params }: { params: PageProps<"/afspraak/[token]">["params"] }) {
  await connection();
  const { token } = await params;
  const a = await afspraakOpToken(token).catch(() => null);
  if (!a) notFound();

  if (a.status === "geannuleerd")
    return <p className="text-lg">Deze afspraak is geannuleerd. Heeft u vragen? Beantwoord dan de e-mail die u van ons ontving.</p>;

  if (a.status !== "open") {
    const vast = a.status === "bevestigd" && a.datum;
    return (
      <>
        <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">{vast ? "Uw afspraak staat vast" : "Uw aanvraag is ontvangen"}</h1>
        <p className="mt-3 text-lg text-ink-soft">
          {vast
            ? "U heeft een afspraakbevestiging per e-mail ontvangen."
            : "Wij controleren onze planning en bevestigen zo snel mogelijk of uw voorkeur lukt. Bij vragen nemen wij contact met u op."}
        </p>
        <dl className="mt-6 divide-y divide-mist rounded-lg border border-line bg-white px-5">
          {(
            [
              ["Voertuig", autoVan(a)],
              [vast ? "Datum" : "Voorkeursdatum", vast ? datumVoluit(a.datum!) : a.voorkeur_datum ? datumVoluit(a.voorkeur_datum) : ""],
              [vast ? "Tijd" : "Dagdeel", vast ? (a.tijd_van ? `${a.tijd_van}${a.tijd_tot ? ` tot ${a.tijd_tot}` : ""} uur` : "") : a.voorkeur_dagdeel ? DAGDEEL_NAAM[a.voorkeur_dagdeel] : ""],
              ["Adres", adresTekst(locatieVan(a))],
              ["Extra voertuigen", a.extra_voertuigen.length ? String(a.extra_voertuigen.length) : ""],
              ["Prijs (incl. btw)", a.totaal != null ? euroPrecies(Number(a.totaal)) : ""],
            ] as [string, string][]
          )
            .filter(([, w]) => w)
            .map(([k, w]) => (
              <div key={k} className="flex justify-between gap-4 py-3">
                <dt className="text-ink-soft">{k}</dt>
                <dd className="text-right font-medium">{w}</dd>
              </div>
            ))}
        </dl>
      </>
    );
  }

  return (
    <>
      <p className="text-ink-soft">{autoVan(a)}</p>
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">Maak uw afspraak compleet</h1>
      <p className="mt-3 max-w-prose text-lg">
        Kies de dag en het dagdeel die u het best uitkomen. Dit is uw voorkeur: wij controleren onze planning en bevestigen zo snel mogelijk of het lukt.
        Bij vragen nemen wij contact met u op.
      </p>
      <AfspraakPlanner token={a.token} dagen={kalender(undefined, undefined, a.voertuig.basisprijs)} woonplaats={a.woonplaats} voertuig={autoVan(a)} />
    </>
  );
}

export default function Page(props: PageProps<"/afspraak/[token]">) {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-12 pb-16">
      <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
        <Inhoud params={props.params} />
      </Suspense>
    </div>
  );
}
