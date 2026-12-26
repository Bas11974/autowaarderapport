import type { Metadata } from "next";
import Link from "next/link";
import { populaireKlassiekers } from "@/lib/populair";
import { paginaMetadata } from "@/lib/seo";

export const metadata: Metadata = paginaMetadata(
  "/klassiekers",
  "De populairste klassiekers en youngtimers in Nederland",
  "Welke klassiekers en youngtimers staan het meest op kenteken in Nederland? Ranglijst op basis van RDW-cijfers, met per model de geschiedenis, uitvoeringen en waarde.",
);

const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" });

export default async function Klassiekers() {
  const { lijst, peildatum } = await populaireKlassiekers();
  return (
    <div className="mx-auto max-w-4xl px-5 pt-12">
      <nav className="text-sm text-ink-soft" aria-label="Kruimelpad">
        <Link href="/dagwaarde" className="underline underline-offset-2">
          Dagwaarde per model
        </Link>
      </nav>
      <h1 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-tight tracking-tight">
        De populairste klassiekers en youngtimers in Nederland
      </h1>
      <p className="mt-4 max-w-prose text-lg text-ink/85">
        Hoeveel exemplaren van een model staan er nog op Nederlands kenteken? Deze ranglijst is gebaseerd op de open data van de RDW en telt alleen auto&apos;s van
        15 jaar en ouder. Per model leest u de geschiedenis, de uitvoeringen, veilingresultaten en waar u op let bij de waarde.
      </p>
      {lijst.length ? (
        <ol className="mt-8 divide-y divide-line overflow-hidden rounded-lg border border-line bg-white">
          {lijst.map((p, i) => (
            <li key={p.href} className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 px-5 py-3">
              <span className="font-display text-lg font-bold text-ink-soft">{i + 1}</span>
              <span>
                <Link href={p.href} className="font-semibold text-eu underline underline-offset-4">
                  {p.naam}
                </Link>{" "}
                <span className="text-sm text-ink-soft">
                  {p.vanaf} tot {p.tot}
                </span>
              </span>
              <span className="text-right tabular-nums">{p.aantal.toLocaleString("nl-NL")} op kenteken</span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-8">De RDW-cijfers worden op dit moment bijgewerkt. Bekijk intussen alle modellen bij Dagwaarde per model.</p>
      )}
      <p className="mt-4 text-sm text-ink-soft">
        Bron: RDW, open data gekentekende voertuigen{peildatum ? `, bijgewerkt op ${datum.format(new Date(peildatum))}` : ""}. Geteld op handelsbenaming en jaar van
        eerste toelating; bij modellen die de RDW onder verschillende namen registreert kan het werkelijke aantal iets afwijken.
      </p>
      <p className="mt-8">
        <Link href="/dagwaarde" className="text-eu underline underline-offset-4">
          Alle merken en modellen
        </Link>
      </p>
    </div>
  );
}
