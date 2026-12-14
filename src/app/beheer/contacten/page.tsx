import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { ContactenLijst } from "@/components/beheer/ContactenLijst";
import { alleContacten, contactSleutel } from "@/lib/overzicht";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "Contacten", robots: { index: false, follow: false } };

async function Inhoud() {
  await connection();
  await vereisRecht("contacten");
  const contacten = await alleContacten();
  return (
    <ContactenLijst
      rijen={contacten.map((c) => ({
        sleutel: contactSleutel(c.email),
        naam: c.naam,
        email: c.email,
        telefoon: c.telefoon,
        plaats: c.plaats,
        taxaties: c.taxaties,
        aanvragen: c.items.length,
        laatst: c.laatst,
      }))}
    />
  );
}

export default function Page() {
  return (
    <div className="px-5 pt-8 lg:px-10">
      <h1 className="mb-6 font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-tight">Contacten</h1>
      <Suspense fallback={<p className="text-ink-soft">Contacten laden…</p>}>
        <Inhoud />
      </Suspense>
    </div>
  );
}
