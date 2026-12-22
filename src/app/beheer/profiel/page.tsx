import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { ProfielFormulier } from "@/components/beheer/BeheerFormulieren";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "Mijn profiel", robots: { index: false, follow: false } };

async function Inhoud() {
  await connection();
  const g = await vereisRecht();
  return <ProfielFormulier waarde={{ email: g.email, naam: g.naam, extra_email: g.extra_email }} />;
}

export default function Page() {
  return (
    <div className="px-5 pt-8 lg:px-10">
      <h1 className="mb-6 font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-tight">Mijn profiel</h1>
      <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
        <Inhoud />
      </Suspense>
    </div>
  );
}
