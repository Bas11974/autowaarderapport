import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MODELINFO } from "@/lib/modelinfo";
import { generatiesVanSegment, MIN_PER_SEGMENT, naam, pad, SEGMENTEN, zichtbareSegmenten, type Segment } from "@/lib/modellen";

export function segmentMetadata(segment: Segment): Metadata {
  const s = SEGMENTEN[segment];
  if (generatiesVanSegment(segment).length < MIN_PER_SEGMENT) return { robots: { index: false } };
  return {
    title: `${s.titel}: dagwaarde, geschiedenis en taxatie per model`,
    description: s.intro,
    alternates: { canonical: `/dagwaarde/${s.slug}` },
  };
}

/** Overzicht van alle modelpagina's in één segment, gesorteerd op merk. */
export function SegmentOverzicht({ segment }: { segment: Segment }) {
  const s = SEGMENTEN[segment];
  const gens = generatiesVanSegment(segment).sort((a, b) => naam(a).localeCompare(naam(b), "nl"));
  if (gens.length < MIN_PER_SEGMENT) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: s.titel,
    itemListElement: gens.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: naam(g), url: `https://autowaarderapport.nl/dagwaarde/${pad(g).join("/")}` })),
  };
  const andere = zichtbareSegmenten().filter((k) => k !== segment);
  return (
    <div className="mx-auto max-w-5xl px-5 pt-12">
      <nav className="text-sm text-ink-soft" aria-label="Kruimelpad">
        <Link href="/dagwaarde" className="underline underline-offset-2">Dagwaarde per model</Link>
      </nav>
      <h1 className="font-display mt-2 text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold tracking-tight">{s.titel}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/85">{s.intro}</p>
      <ul className="mt-8 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {gens.map((g) => {
          const p = pad(g).join("/");
          return (
            <li key={p}>
              <Link href={`/dagwaarde/${p}`} className="text-eu underline underline-offset-4">{naam(g)}</Link>{" "}
              <span className="text-sm text-ink-soft">{g.vanaf}–{g.tot}{MODELINFO[p] ? "" : ""}</span>
            </li>
          );
        })}
      </ul>
      {andere.length > 0 && (
        <p className="mt-10 text-sm text-ink-soft">
          Ook bekijken:{" "}
          {andere.map((k, i) => (
            <span key={k}>{i > 0 && ", "}<Link href={`/dagwaarde/${SEGMENTEN[k].slug}`} className="underline underline-offset-2">{SEGMENTEN[k].titel}</Link></span>
          ))}
        </p>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
