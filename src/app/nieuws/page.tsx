import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { NieuwsbriefAanmelding } from "@/components/NieuwsbriefAanmelding";
import { BERICHTEN, verschenenOp } from "@/lib/nieuws";
import { paginaMetadata } from "@/lib/seo";

export const metadata: Metadata = paginaMetadata(
  "/nieuws",
  "Nieuws over autowaarde, bijtelling en youngtimers",
  "Actueel nieuws over de youngtimerregeling, bijtelling, pseudo-eindheffing, greentimer en het taxeren van klassiekers.",
);

const datum = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" });

async function Lijst() {
  await connection();
  const nu = new Date();
  const zichtbaar = BERICHTEN.filter((b) => verschenenOp(b) <= nu).sort((a, b) => b.datum.localeCompare(a.datum));
  if (!zichtbaar.length) return <p className="mt-8 text-ink-soft">Het eerste nieuwsbericht verschijnt binnenkort.</p>;
  return (
    <ul className="mt-8 divide-y divide-line border-y border-line">
      {zichtbaar.map((b) => (
        <li key={b.slug} className="flex gap-5 py-5">
          {b.foto && (
            <Link href={`/nieuws/${b.slug}`} className="relative hidden h-28 w-40 shrink-0 self-start overflow-hidden rounded-md border border-line sm:block" tabIndex={-1} aria-hidden>
              <Image src={b.foto.src} alt="" fill sizes="160px" className="object-cover" />
            </Link>
          )}
          <div>
            <p className="text-sm text-ink-soft">{datum.format(verschenenOp(b))}</p>
            <Link href={`/nieuws/${b.slug}`} className="font-display text-xl font-bold hover:underline">{b.titel}</Link>
            <p className="mt-1 text-ink-soft">{b.excerpt}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Nieuws() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-12">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold tracking-tight">Nieuws</h1>
      <p className="mt-3 text-lg text-ink-soft">Over autowaarde, bijtelling, youngtimers en de regels rond de auto van de zaak.</p>
      <Suspense fallback={<p className="mt-8 text-ink-soft">Nieuws laden…</p>}>
        <Lijst />
      </Suspense>
      <section aria-labelledby="nb-titel" className="mt-12 rounded-lg border border-line bg-white px-6 py-6">
        <h2 id="nb-titel" className="font-display text-2xl font-bold">Dit nieuws in uw mailbox</h2>
        <p className="mb-4 mt-1 text-ink-soft">Kies of u de nieuwsbrief elke week of eens per maand wilt ontvangen.</p>
        <NieuwsbriefAanmelding />
      </section>
    </div>
  );
}
