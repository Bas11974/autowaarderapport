import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { BoekFormulier } from "@/components/Formulieren";
import { aanbrengerOpId, verzoekOpToken, werkVerzoekBij } from "@/lib/opslag";
import { PRODUCTEN } from "@/lib/producten";

export const metadata: Metadata = { title: "Uw aanvraag inplannen", robots: { index: false, follow: false } };

const DIENST = {
  fysiek: { naam: "Taxatie op locatie", product: "fysiek" },
  uitgebreid: { naam: "Uitgebreid waarderapport", product: "uitgebreid" },
  basis: { naam: "Online waarderapport", product: "basis" },
} as const;

async function Inhoud({ params }: { params: PageProps<"/boeken/[token]">["params"] }) {
  await connection();
  const { token } = await params;
  const v = await verzoekOpToken(token).catch(() => null);
  if (!v) notFound();
  if (v.status === "verstuurd") await werkVerzoekBij(v.id, { status: "geopend" }).catch(() => {});
  const a = await aanbrengerOpId(v.aanbrenger_id).catch(() => null);
  const d = DIENST[v.dienst];
  const p = PRODUCTEN.find((x) => x.id === d.product);

  if (v.status === "geannuleerd")
    return <p className="text-lg">Deze aanvraag is geannuleerd. Heeft u vragen? Neemt u dan contact op met {a?.kantoor ?? "degene die de aanvraag heeft klaargezet"}.</p>;

  return (
    <>
      <p className="text-ink-soft">Klaargezet door {a ? `${a.naam}, ${a.kantoor}` : "uw adviseur"}</p>
      <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-extrabold tracking-tight">{d.naam}</h1>
      <dl className="mt-6 divide-y divide-mist rounded-lg border border-line bg-white px-5">
        {[
          ["Voor", v.klant_naam],
          ["Kenteken", v.kenteken ?? "Nog niet opgegeven"],
          ["Prijs", p ? p.prijs : "Volgt"],
          ["Levertijd", p?.levertijd ?? ""],
        ]
          .filter(([, w]) => w)
          .map(([k, w]) => (
            <div key={k} className="flex justify-between gap-4 py-3">
              <dt className="text-ink-soft">{k}</dt>
              <dd className="text-right font-medium">{w}</dd>
            </div>
          ))}
      </dl>
      {v.notitie && <p className="mt-4 border-l-4 border-plate pl-4">{v.notitie}</p>}
      {p && (
        <ul className="mt-6 list-disc space-y-1 pl-5 text-ink/85">
          {p.bevat.map((b) => <li key={b}>{b}</li>)}
        </ul>
      )}
      <div className="mt-8">
        {v.status === "geboekt" || v.status === "uitgevoerd" ? (
          <p role="status" className="rounded-lg border border-ok/40 bg-white px-6 py-5">
            U heeft deze aanvraag al ingepland. Wij nemen contact met u op.
          </p>
        ) : (
          <BoekFormulier token={v.token} dienst={v.dienst} />
        )}
      </div>
      <p className="mt-5 text-sm text-ink-soft">U betaalt pas als de afspraak vaststaat. U ontvangt daarvoor een aparte e-mail met een betaallink.</p>
    </>
  );
}

export default function Page(props: PageProps<"/boeken/[token]">) {
  return (
    <div className="mx-auto max-w-2xl px-5 pt-12">
      <Suspense fallback={<p className="text-ink-soft">Aanvraag laden…</p>}>
        <Inhoud params={props.params} />
      </Suspense>
    </div>
  );
}
