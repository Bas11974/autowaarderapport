import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { AanvragenBord } from "@/components/beheer/AanvragenBord";
import { alleAanvragen } from "@/lib/overzicht";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "Aanvragen", robots: { index: false, follow: false } };

async function Inhoud() {
  await connection();
  const g = await vereisRecht("aanvragen");
  const rijen = await alleAanvragen();
  return <AanvragenBord rijen={rijen} magVerwijderen={g.rechten.includes("gebruikers")} />;
}

export default function Page() {
  return (
    <div className="px-5 pt-8 lg:px-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-tight">Aanvragen</h1>
        <Link href="/beheer/aanvragen/nieuw" className="rounded-lg bg-eu px-5 py-2.5 font-semibold text-white hover:bg-eu/90">
          Aanvraag aanmaken
        </Link>
      </div>
      <Suspense fallback={<p className="text-ink-soft">Aanvragen laden…</p>}>
        <Inhoud />
      </Suspense>
    </div>
  );
}
