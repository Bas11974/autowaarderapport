import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { dossierOpId } from "@/lib/opslag";
import { PRODUCTEN } from "@/lib/producten";
import { binnenLimiet, maskeerEmail, zoekRapportLink } from "@/lib/rapportlinks";
import { BestelKnop } from "./BestelKnop";
import { UITGEBREID_TE_KOOP } from "@/lib/aanbod";

export const metadata: Metadata = {
  title: "Uitgebreid waarderapport bestellen",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

const PRODUCT = PRODUCTEN.find((p) => p.id === "uitgebreid")!;

function Rij({ k, w }: { k: string; w: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-line/60 py-2.5">
      <dt className="text-ink-soft">{k}</dt>
      <dd className="text-right font-semibold">{w}</dd>
    </div>
  );
}

async function Inhoud({ params }: { params: PageProps<"/bestellen/[token]">["params"] }) {
  await connection();
  if (!(await binnenLimiet("bestellen", 30)))
    return <p className="text-lg">U heeft deze pagina te vaak in korte tijd geopend. Probeer het over tien minuten opnieuw.</p>;
  const { token } = await params;
  const link = await zoekRapportLink(token, "bestellen");
  if (!link) notFound();
  const v = link.voertuig;

  if (link.dossier_id) {
    const d = await dossierOpId(link.dossier_id).catch(() => null);
    if (d && !d.verwijderd_op)
      return (
        <div>
          <p className="text-lg">U heeft het uitgebreid waarderapport voor deze auto al aangevraagd.</p>
          <Link href={`/dossier/${d.token}`} className="mt-6 inline-block rounded-md bg-ink px-6 py-3 font-semibold text-white">
            Verder met uw aanvraag
          </Link>
        </div>
      );
  }

  if (!UITGEBREID_TE_KOOP)
    return (
      <div>
        <p className="text-lg leading-relaxed">
          Het uitgebreid waarderapport is tijdelijk niet te bestellen. Heeft u een ondertekend rapport nodig voor uw verzekeraar of de
          Belastingdienst? Dan kunt u een taxatie op locatie aanvragen. Een beëdigd taxateur komt bij u langs.
        </p>
        <Link href="/taxatie/fysiek" className="mt-6 inline-block rounded-md bg-ink px-6 py-3 font-semibold text-white">
          Bekijk de taxatie op locatie
        </Link>
      </div>
    );

  return (
    <div>
      <p className="text-lg leading-relaxed">
        Uw gegevens staan al klaar. Na het starten vult u een korte vragenlijst in, uploadt u foto's van uw auto en rekent u af. Een beëdigd
        taxateur beoordeelt daarna uw auto en ondertekent het rapport.
      </p>
      <dl className="my-8 rounded-lg border border-line bg-white px-5 py-2">
        <Rij k="Rapport" w={PRODUCT.naam} />
        <Rij k="Auto" w={`${v.merk} ${v.model}${v.bouwjaar ? ` (${v.bouwjaar})` : ""}`} />
        {link.kenteken && <Rij k="Kenteken" w={link.kenteken} />}
        {link.kilometerstand ? <Rij k="Kilometerstand" w={`${link.kilometerstand.toLocaleString("nl-NL")} km`} /> : null}
        <Rij k="E-mailadres" w={maskeerEmail(link.email)} />
        <Rij k="Prijs" w={`${PRODUCT.prijs}, ${PRODUCT.levertijd.toLowerCase()}`} />
      </dl>
      <ul className="mb-8 space-y-1.5 text-ink/85">
        {PRODUCT.bevat.map((b) => (
          <li key={b}>✓ {b}</li>
        ))}
      </ul>
      {PRODUCT.letop && <p className="mb-8"><strong>Let op:</strong> {PRODUCT.letop}</p>}
      <BestelKnop token={token} />
      <p className="mt-4 text-sm text-ink-soft">
        Klopt het e-mailadres niet? Vraag het rapport dan aan via de <Link href="/uitgebreid-waarderapport" className="underline">bestelpagina</Link>.
      </p>
    </div>
  );
}

export default function Page({ params }: PageProps<"/bestellen/[token]">) {
  return (
    <div className="mx-auto max-w-2xl px-5 py-14">
      <h1 className="font-display text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight">Uitgebreid waarderapport bestellen</h1>
      <div className="mt-6">
        <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
          <Inhoud params={params} />
        </Suspense>
      </div>
    </div>
  );
}
