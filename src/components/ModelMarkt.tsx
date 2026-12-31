import { cacheLife } from "next/cache";
import { euro } from "@/lib/euro";
import { type Generatie, meervoudModel, naam, pad, RDW_ZOEK } from "@/lib/modellen";
import { registerLive, registerVoorModel } from "@/lib/rdw-import";
import { MIN_WAARNEMINGEN, waardeVoor } from "@/lib/waardes";
import { bijUitgebreid } from "@/lib/aanbod";

/** Grens van de RDW-cijfers: alleen auto's van 15 jaar en ouder. */
const GRENS = new Date().getUTCFullYear() - 15;

async function marktData(sleutel: string, merk: string, model: string, vanaf: number, tot: number) {
  "use cache";
  cacheLife("hours");
  const z = RDW_ZOEK[sleutel];
  // Jonge modellen (live) halen we rechtstreeks bij de RDW; de wekelijkse import kent alleen auto's van 15 jaar en ouder.
  const totJaar = z?.live ? (z.tot ?? tot) : Math.min(z?.tot ?? tot, GRENS);
  const [register, waarde] = await Promise.all([
    z?.live
      ? registerLive(z.merk, z.live, z.vanaf ?? vanaf, totJaar, z.elektrisch).catch(() => null)
      : z
        ? registerVoorModel(z.merk, z.patroon, z.vanaf ?? vanaf, totJaar).catch(() => null)
        : null,
    // Zelfde bouwjaren als bij de RDW-telling: generaties overlappen (E30 en E36 in 1990-1994) en horen niet in één prijsband.
    waardeVoor(merk, model, undefined, { vanaf: z?.vanaf ?? vanaf, tot: z?.tot ?? tot }).catch(() => null),
  ]);
  return { register, waarde, vanaf: z?.vanaf ?? vanaf, tot: totJaar };
}

/** Prijsband voor titel en beschrijving; null als er te weinig waarnemingen zijn. */
export async function prijsbandVoor(g: Generatie) {
  return (await marktData(pad(g).join("/"), g.merk, g.model, g.vanaf, g.tot)).waarde;
}

/** Aantal op kenteken in de kerncijfers bovenaan de pagina. */
export async function AantalNL({ g }: { g: Generatie }) {
  const d = await marktData(pad(g).join("/"), g.merk, g.model, g.vanaf, g.tot);
  const totaal = d.register?.reduce((s, r) => s + r.aantal, 0);
  return <>{totaal ? `${totaal.toLocaleString("nl-NL")} op kenteken` : "niet bekend"}</>;
}

/** Marktwaarde en aantallen per bouwjaar. */
export async function ModelMarkt({ g }: { g: Generatie }) {
  const n = naam(g);
  const d = await marktData(pad(g).join("/"), g.merk, g.model, g.vanaf, g.tot);
  const max = Math.max(...(d.register ?? []).map((r) => r.aantal), 1);
  const totaal = d.register?.reduce((s, r) => s + r.aantal, 0) ?? 0;
  return (
    <>
      <h2 className="font-display mt-10 text-2xl font-bold">Wat is een {n} waard?</h2>
      {d.waarde ? (
        <>
          <p className="mt-3 text-lg text-ink/85">
            Vergelijkbare {meervoudModel(n)} uit {d.waarde.vanaf} tot {d.waarde.tot} worden aangeboden of verkocht voor{" "}
            <strong>
              {euro(d.waarde.laag)} tot {euro(d.waarde.hoog)}
            </strong>
            , met een middenwaarde van {euro(d.waarde.midden)}.
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Gebaseerd op {d.waarde.waarnemingen} prijzen uit de afgelopen twee jaar: vooral vraagprijzen uit advertenties en, waar beschikbaar, veilingresultaten en taxaties. De helft van de prijzen valt binnen deze
            bandbreedte. Staat, historie en uitvoering bepalen waar uw auto valt.
          </p>
        </>
      ) : (
        <p className="mt-3 text-lg text-ink/85">
          Wij hebben nog te weinig vergelijkbare verkopen om hier een betrouwbare bandbreedte te tonen (minimaal {MIN_WAARNEMINGEN}). Vul uw kenteken in voor een
          indicatie, {bijUitgebreid("of vraag een uitgebreid waarderapport aan: dan zoekt een autowaardespecialist vergelijkbare advertenties en veilingresultaten voor uw auto.", "of kies een taxatie op locatie: dan beoordeelt een taxateur uw auto en zoekt hij vergelijkbare advertenties en veilingresultaten.")}
        </p>
      )}
      {d.register && totaal > 0 && (
        <>
          <h2 className="font-display mt-10 text-2xl font-bold">Hoeveel {meervoudModel(n)} zijn er nog in Nederland?</h2>
          <p className="mt-3 text-lg text-ink/85">
            Volgens de RDW staan er {totaal.toLocaleString("nl-NL")} {meervoudModel(n)} met een bouwjaar van {d.vanaf} tot en met {d.tot} op Nederlands kenteken.
          </p>
          <table className="mt-4 w-full max-w-md border-collapse text-left">
            <caption className="sr-only">Aantal op kenteken per bouwjaar</caption>
            <thead>
              <tr className="border-b border-ink text-sm">
                <th scope="col" className="py-1 pr-3 font-semibold">
                  Bouwjaar
                </th>
                <th scope="col" className="py-1 font-semibold">
                  Op kenteken
                </th>
              </tr>
            </thead>
            <tbody>
              {d.register.map((r) => (
                <tr key={r.jaar} className="border-b border-line">
                  <td className="py-1 pr-3">{r.jaar}</td>
                  <td className="py-1">
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true" className="inline-block h-2.5 rounded-sm bg-plate-deep" style={{ width: `${Math.max(2, (r.aantal / max) * 12)}rem` }} />
                      {r.aantal.toLocaleString("nl-NL")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-sm text-ink-soft">Bron: RDW Open Data, wekelijks bijgewerkt. Zonder geschorste of geëxporteerde auto&apos;s.</p>
        </>
      )}
    </>
  );
}
