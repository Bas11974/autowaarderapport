import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { NieuweAanvraagFormulier } from "@/components/beheer/BeheerFormulieren";
import { datumVoluit, euroPrecies, kalender } from "@/lib/afspraak-kalender";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "Aanvraag aanmaken", robots: { index: false, follow: false } };

async function Inhoud() {
  await connection();
  await vereisRecht("aanvragen");
  const dagen = kalender()
    .filter((d) => d.prijs !== null)
    .map((d) => ({ datum: d.datum, label: `${datumVoluit(d.datum)} (${euroPrecies(d.prijs!)})` }));
  return <NieuweAanvraagFormulier dagen={dagen} />;
}

export default function Page() {
  return (
    <div className="px-5 pt-8 lg:px-10">
      <Link href="/beheer/aanvragen" className="text-eu underline underline-offset-4">
        Terug naar aanvragen
      </Link>
      <h1 className="mb-6 mt-3 font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-tight">Aanvraag aanmaken</h1>
      <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
        <Inhoud />
      </Suspense>
    </div>
  );
}
