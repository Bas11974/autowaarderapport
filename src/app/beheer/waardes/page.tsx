import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { RdwKnop } from "@/components/RdwKnop";
import { WaardeImport } from "@/components/WaardeImport";
import { MarktwaardeProef } from "@/components/MarktwaardeProef";
import { MarktwaardeTest } from "@/components/MarktwaardeTest";
import { WaardemodelInstelling } from "@/components/WaardemodelInstelling";
import { WAARDEMODEL_ACTIEF } from "@/lib/gratis-rapport";
import { afgeleidInstellingen, kortingPct, laatsteBerekeningen, MIN_AUTOS } from "@/lib/waardemodel";
import { AfgeleidInstelling } from "@/components/AfgeleidInstelling";
import { euro } from "@/lib/euro";
import { vereisRecht } from "@/lib/sessie";
import { MIN_WAARNEMINGEN, waardeOverzicht } from "@/lib/waardes";

export const maxDuration = 300;

export const metadata: Metadata = { title: "Waardedatabase", robots: { index: false } };

async function Inhoud({ searchParams }: { searchParams: PageProps<"/beheer/waardes">["searchParams"] }) {
  await connection();
  await vereisRecht("instellingen");
  const zoek = String((await searchParams).zoek ?? "").slice(0, 60);
  const [{ rijen, totaal }, korting, berekeningen, afgeleid] = await Promise.all([waardeOverzicht(zoek), kortingPct(), laatsteBerekeningen(), afgeleidInstellingen()]);
  return (
    <>
      <p className="mt-3 text-lg text-ink-soft">
        {totaal.toLocaleString("nl-NL")} prijswaarnemingen. Een waarde wordt op de site getoond vanaf {MIN_WAARNEMINGEN} waarnemingen van hetzelfde model binnen twee bouwjaren, uit de afgelopen twee jaar.
      </p>
      <RdwKnop />
      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold">Waardemodel gratis rapport</h2>
        <p className="mt-1 text-ink-soft">
          {WAARDEMODEL_ACTIEF
            ? "Het model staat aan: klanten zien de indicatie in het gratis rapport."
            : "Het model staat nog uit: we rekenen mee en slaan de uitkomst op, maar klanten zien nog geen waarde. Aanzetten met NEXT_PUBLIC_WAARDEMODEL_ACTIEF=1 in Vercel zodra de data van autokopen.nl gekoppeld is."}{" "}
          Vergelijkbaar: zelfde merk en model, bouwjaar ±1, zelfde brandstof, kilometerstand binnen 30% (minstens 20.000 km), advertenties van de laatste 60 dagen.
          Een waarde vanaf {MIN_AUTOS} auto&apos;s: het 25e tot 75e percentiel van de vraagprijzen, min het percentage hieronder, afgerond op € 500.
        </p>
        <WaardemodelInstelling huidig={korting} />
        <AfgeleidInstelling huidig={afgeleid} />
        <h3 className="mt-6 font-display text-lg font-bold">Marktwaarde-API van autokopen.nl testen</h3>
        <p className="mt-1 text-sm text-ink-soft">Elke test telt mee voor de limiet van 500 aanvragen per dag. Het rapport gebruikt de API vanzelf zodra AUTOKOPEN_KEY in Vercel staat; zonder antwoord valt het terug op het eigen model.</p>
        <MarktwaardeTest />
        <h3 className="mt-6 font-display text-lg font-bold">Proef: modellen zonder prijsband</h3>
        <p className="mt-1 text-sm text-ink-soft">
          Vraagt per model de marktwaarde op van vijf auto&apos;s uit de RDW-data, met een aangenomen kilometerstand. Duurt ongeveer tien minuten; laat dit scherm open. Er wordt niets opgeslagen of op de site gezet.
        </p>
        <MarktwaardeProef />
        {berekeningen.length > 0 && (
          <table className="mt-4 w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b-2 border-ink">
                <th className="py-2 pr-3">Moment</th>
                <th className="py-2 pr-3">Auto</th>
                <th className="py-2 pr-3 text-right">Km</th>
                <th className="py-2 pr-3">Bron</th>
                <th className="py-2 pr-3 text-right">Marktwaarde</th>
                <th className="py-2 text-right">Indicatie</th>
              </tr>
            </thead>
            <tbody>
              {berekeningen.map((b) => (
                <tr key={b.berekend_op + (b.kenteken ?? "")} className="border-b border-line">
                  <td className="py-2 pr-3">{new Date(b.berekend_op).toLocaleString("nl-NL", { dateStyle: "short", timeStyle: "short" })}</td>
                  <td className="py-2 pr-3">
                    {b.merk} {b.model} {b.bouwjaar ?? ""} {b.brandstof ? `(${b.brandstof.toLowerCase()})` : ""}
                  </td>
                  <td className="py-2 pr-3 text-right">{b.km?.toLocaleString("nl-NL") ?? "–"}</td>
                  <td className="py-2 pr-3">
                    {b.methode === "autokopen_api"
                      ? `autokopen-API${b.nauwkeurigheid ? ` (nauwkeurigheid ${b.nauwkeurigheid})` : ""}${b.api_status && b.api_status !== "waarde" ? `: ${b.api_status.replace("_", " ")}` : ""}`
                      : `eigen model, ${b.aantal} auto's`}
                  </td>
                  <td className="py-2 pr-3 text-right">{b.marktwaarde ? euro(b.marktwaarde) : "–"}</td>
                  <td className="py-2 text-right">
                    {b.laag !== null && b.hoog !== null ? (b.laag === b.hoog ? euro(b.laag) : `${euro(b.laag)} tot ${euro(b.hoog)}`) : "geen waarde"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold">Waarnemingen toevoegen</h2>
        <p className="mt-1 text-ink-soft">
          Advertenties en veilingresultaten uit het marktonderzoek en getaxeerde waarden komen er bij elke ondertekening vanzelf bij. Hier voegt u er meer toe, bijvoorbeeld
          een export van autokopen.nl of veilingresultaten. Eén regel per auto: merk; model; bouwjaar; km; prijs; soort; bron; url; datum; brandstof. Soort is advertentie, veiling,
          verkocht of taxatie. Km, bron, url, datum en brandstof mogen leeg zijn; het waardemodel van het gratis rapport gebruikt alleen advertenties met km en brandstof.
        </p>
        <WaardeImport />
      </section>
      <section className="mt-10">
        <form className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-2xl font-bold">Waarde per model en bouwjaar</h2>
          <label className="text-sm">
            Zoeken op merk of model
            <input name="zoek" defaultValue={zoek} className="ml-2 rounded-md border border-line bg-white px-3 py-1.5" />
          </label>
        </form>
        {rijen.length === 0 ? (
          <p className="mt-4 text-ink-soft">Nog geen waarnemingen{zoek ? " voor deze zoekopdracht" : ""}.</p>
        ) : (
          <table className="mt-4 w-full border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-ink">
                <th className="py-2 pr-3">Merk en model</th>
                <th className="py-2 pr-3">Bouwjaar</th>
                <th className="py-2 pr-3 text-right">Aantal</th>
                <th className="py-2 pr-3 text-right">Laag</th>
                <th className="py-2 pr-3 text-right">Midden</th>
                <th className="py-2 text-right">Hoog</th>
              </tr>
            </thead>
            <tbody>
              {rijen.map((r) => (
                <tr key={`${r.merk}-${r.model}-${r.jaar}`} className="border-b border-line">
                  <td className="py-2 pr-3">
                    {r.merk} {r.model}
                  </td>
                  <td className="py-2 pr-3">{r.jaar}</td>
                  <td className={`py-2 pr-3 text-right ${r.waarnemingen < MIN_WAARNEMINGEN ? "text-ink-soft" : "font-semibold"}`}>{r.waarnemingen}</td>
                  <td className="py-2 pr-3 text-right">{euro(r.laag)}</td>
                  <td className="py-2 pr-3 text-right font-semibold">{euro(r.midden)}</td>
                  <td className="py-2 text-right">{euro(r.hoog)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}

export default function Page(props: PageProps<"/beheer/waardes">) {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-10">
      <Link href="/beheer" className="text-sm underline underline-offset-4">
        Terug naar het beheer
      </Link>
      <h1 className="font-display mt-2 text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">Waardedatabase</h1>
      <Suspense fallback={null}>
        <Inhoud searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
