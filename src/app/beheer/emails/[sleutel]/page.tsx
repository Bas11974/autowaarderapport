import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { herstelSjabloonActie, testSjabloonActie } from "@/app/beheer/acties";
import { SjabloonFormulier } from "@/components/beheer/BeheerFormulieren";
import { mailKnop } from "@/lib/mail";
import { huidigSjabloon, sjabloonDef, VOORBEELD, zetOm } from "@/lib/sjablonen";
import { vereisRecht } from "@/lib/sessie";

export const metadata: Metadata = { title: "E-mailsjabloon", robots: { index: false, follow: false } };

const moment = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Amsterdam" });

async function Inhoud({ params, searchParams }: { params: PageProps<"/beheer/emails/[sleutel]">["params"]; searchParams: PageProps<"/beheer/emails/[sleutel]">["searchParams"] }) {
  await connection();
  await vereisRecht("emails");
  const { sleutel } = await params;
  const sp = await searchParams;
  const def = sjabloonDef(sleutel);
  if (!def) notFound();
  const huidig = await huidigSjabloon(sleutel);
  const voorbeeld = zetOm(def, huidig, VOORBEELD, {
    gegevens: { html: `<table style="width:100%;border-collapse:collapse;margin:12px 0"><tr><td style="color:#46535e;padding:6px;border-bottom:1px solid #eef2f4">Datum</td><td style="text-align:right;font-weight:bold;padding:6px;border-bottom:1px solid #eef2f4">${VOORBEELD.datum}</td></tr><tr><td style="color:#46535e;padding:6px">Adres</td><td style="text-align:right;font-weight:bold;padding:6px">${VOORBEELD.adres}</td></tr></table>`, tekst: "" },
    knop: { html: mailKnop("#", "Knop in de mail", true), tekst: "" },
  });
  return (
    <>
      <h1 className="font-display text-[clamp(1.8rem,3.5vw,2.5rem)] font-extrabold tracking-tight">{def.naam}</h1>
      <p className="mt-1 text-ink-soft">{def.wanneer}</p>
      <p className="mt-1 text-sm text-ink-soft">
        {huidig.eigen ? `Aangepast${huidig.gewijzigd_door ? ` door ${huidig.gewijzigd_door}` : ""}${huidig.gewijzigd_op ? ` op ${moment.format(new Date(huidig.gewijzigd_op))}` : ""}` : "Standaardtekst"}
      </p>
      {sp.hersteld && <p role="status" className="mt-3 text-ok">De standaardtekst is hersteld.</p>}
      {sp.test && <p role="status" className="mt-3 text-ok">Testmail verstuurd naar uw eigen adres.</p>}
      <div className="mt-6 grid gap-8 xl:grid-cols-2">
        <section className="rounded-xl border border-line bg-white p-5">
          <SjabloonFormulier key={huidig.gewijzigd_op ?? "standaard"} sleutel={sleutel} onderwerp={huidig.onderwerp} tekst={huidig.tekst} variabelen={def.variabelen} blokken={def.blokken} />
          <div className="mt-4 flex flex-wrap gap-4 border-t border-line pt-4 text-sm">
            <form action={testSjabloonActie}>
              <input type="hidden" name="sleutel" value={sleutel} />
              <button type="submit" className="font-semibold text-eu underline underline-offset-4">Testmail naar mijzelf sturen</button>
            </form>
            {huidig.eigen && (
              <form action={herstelSjabloonActie}>
                <input type="hidden" name="sleutel" value={sleutel} />
                <button type="submit" className="text-alert underline underline-offset-4">Standaardtekst herstellen</button>
              </form>
            )}
          </div>
        </section>
        <section>
          <p className="text-sm text-ink-soft">Voorbeeld met testgegevens (na opslaan bijgewerkt)</p>
          <p className="mt-1 font-semibold">Onderwerp: {voorbeeld.onderwerp}</p>
          <iframe title="Voorbeeld van de e-mail" srcDoc={voorbeeld.html} sandbox="" className="mt-2 h-[640px] w-full rounded-xl border border-line bg-white" />
        </section>
      </div>
    </>
  );
}

export default function Page(props: PageProps<"/beheer/emails/[sleutel]">) {
  return (
    <div className="px-5 pt-8 lg:px-10">
      <Link href="/beheer/emails" className="text-eu underline underline-offset-4">Terug naar e-mailsjablonen</Link>
      <div className="mt-3">
        <Suspense fallback={<p className="text-ink-soft">Laden…</p>}>
          <Inhoud params={props.params} searchParams={props.searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
