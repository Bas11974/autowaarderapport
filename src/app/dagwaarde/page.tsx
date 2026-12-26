import type { Metadata } from "next";
import Link from "next/link";
import { GENERATIES, generatiesVanSegment, merken, naam, pad, SEGMENTEN, zichtbareSegmenten, type Categorie } from "@/lib/modellen";
import { paginaMetadata } from "@/lib/seo";

export const metadata: Metadata = paginaMetadata(
  "/dagwaarde",
  "Dagwaarde per merk en model",
  "Dagwaarde en taxatie van klassiekers, youngtimers, motoren en campers per merk, model en generatie.",
);

const KOPPEN: Record<Categorie, string> = { auto: "Auto's", motor: "Motoren", camper: "Campers" };

export default function Overzicht() {
  return (
    <div className="mx-auto max-w-5xl px-5 pt-12">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold tracking-tight">Dagwaarde per merk en model</h1>
      <p className="mt-3">
        <Link href="/klassiekers" className="text-eu underline underline-offset-4">
          Bekijk de populairste klassiekers en youngtimers in Nederland, op basis van RDW-cijfers
        </Link>
      </p>
      <ul className="mt-8 flex flex-wrap gap-3">
        {zichtbareSegmenten().map((k) => (
          <li key={k}>
            <Link href={`/dagwaarde/${SEGMENTEN[k].slug}`} className="inline-block rounded-md border-2 border-ink bg-white px-4 py-2 font-semibold hover:bg-mist">
              {SEGMENTEN[k].titel} <span className="font-normal text-ink-soft">({generatiesVanSegment(k).length})</span>
            </Link>
          </li>
        ))}
      </ul>
      {(Object.keys(KOPPEN) as Categorie[]).map((c) => (
        <section key={c} className="mt-10">
          <h2 className="font-display text-2xl font-bold">{KOPPEN[c]}</h2>
          <p className="mt-2 text-sm text-ink-soft">
            Merken:{" "}
            {[...merken(c).entries()].map(([slug, gens], i) => (
              <span key={slug}>{i > 0 && ", "}<Link href={`/dagwaarde/${slug}`} className="underline underline-offset-2">{gens[0].merk}</Link></span>
            ))}
          </p>
          <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {GENERATIES.filter((g) => g.categorie === c).map((g) => (
              <li key={pad(g).join("/")}>
                <Link href={`/dagwaarde/${pad(g).join("/")}`} className="text-eu underline underline-offset-4">
                  {naam(g)}
                </Link>{" "}
                <span className="text-sm text-ink-soft">{g.vanaf}–{g.tot}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
