import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { eigenSjablonen, SJABLONEN } from "@/lib/sjablonen";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "E-mailsjablonen", robots: { index: false, follow: false } };

async function Inhoud() {
  await connection();
  await vereisRecht("emails");
  const eigen = await eigenSjablonen().catch(() => new Map());
  const groepen = [...new Set(SJABLONEN.map((s) => s.groep))];
  return (
    <>
      {groepen.map((gr) => (
        <section key={gr} className="mb-8">
          <h2 className="font-display text-xl font-bold">{gr}</h2>
          <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-white">
            {SJABLONEN.filter((s) => s.groep === gr).map((s) => (
              <li key={s.sleutel} className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
                <div>
                  <Link href={`/beheer/emails/${s.sleutel}`} className="font-semibold text-eu underline underline-offset-4">{s.naam}</Link>
                  <p className="text-sm text-ink-soft">{s.wanneer}</p>
                </div>
                <span className={`rounded-md px-2 py-0.5 text-sm ${eigen.has(s.sleutel) ? "bg-plate/40" : "bg-mist"}`}>{eigen.has(s.sleutel) ? "Aangepast" : "Standaard"}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-sm text-ink-soft">Het gratis autorapport en de inlogmails hebben een vaste opmaak met berekende waarden en staan daarom niet in deze lijst.</p>
    </>
  );
}

export default function Page() {
  return (
    <div className="px-5 pt-8 lg:px-10">
      <h1 className="mb-6 font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-tight">E-mailsjablonen</h1>
      <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
        <Inhoud />
      </Suspense>
    </div>
  );
}
