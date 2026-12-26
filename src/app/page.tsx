import { BtwLabel, Prijs } from "@/components/Prijs";
import { BtwSchakelaar } from "@/components/BtwSchakelaar";
import Image from "next/image";
import { HeroIndeling } from "@/components/HeroIndeling";
import Link from "next/link";
import { BEELDEN } from "@/lib/beelden";
import { WaardeFlow } from "@/components/WaardeFlow";
import { LaatsteNieuws } from "@/components/LaatsteNieuws";
import { TaxateursRij } from "@/components/Taxateurs";
import { Suspense } from "react";
import { AANBOD } from "@/lib/producten";
import { GRATIS_LIDWOORD, GRATIS_NAAM_KLEIN } from "@/lib/gratis-rapport";
import type { Metadata } from "next";
import { deelMetadata } from "@/lib/seo";
import { bijUitgebreid } from "@/lib/aanbod";

// Titel en beschrijving van de homepage staan in de layout; hier alleen canonical en deelgegevens.
export const metadata: Metadata = deelMetadata(
  "/",
  "Wat is uw auto waard? Waarderapport en taxatie op kenteken",
  "Vul uw kenteken in en zie direct uw auto zoals de RDW hem kent. Van gratis indicatie tot een rapport van een beëdigd taxateur.",
);

const FAQ: [string, string][] = [
  [
    "Hoe bepaal ik de dagwaarde van mijn auto?",
    "Vul uw kenteken in. We halen de gegevens op bij de RDW, zoals bouwjaar, uitvoering en nieuwprijs. Voor een onderbouwde waarde kiest u het online waarderapport: daarin vergelijken we uw auto met vergelijkbare auto's die nu te koop staan, rekening houdend met kilometerstand en staat.",
  ],
  [
    `Is ${GRATIS_LIDWOORD} ${GRATIS_NAAM_KLEIN} geschikt voor mijn verzekeraar?`,
    bijUitgebreid(
      "Nee. Het gratis rapport en het online waarderapport zijn indicatief. Verzekeraars en de Belastingdienst vragen een rapport van een onafhankelijk taxateur. Kies daarvoor het uitgebreide waarderapport of een taxatie op locatie; die worden ondertekend door een beëdigd taxateur.",
      "Nee. Het gratis rapport en het online waarderapport zijn indicatief. Verzekeraars en de Belastingdienst vragen een rapport van een onafhankelijk taxateur. Kies daarvoor een taxatie op locatie; dat rapport wordt ondertekend door een beëdigd taxateur.",
    ),
  ],
  [
    "Wat is het verschil tussen dagwaarde, handelsprijs en inruilprijs?",
    "De verkoopadviesprijs is wat u redelijkerwijs krijgt als u de auto zelf verkoopt. De handelsprijs is wat een autobedrijf ervoor betaalt om hem door te verkopen. De inruilprijs is wat u krijgt bij inruil op een andere auto. Inruilen levert meestal het minst op.",
  ],
  [
    "Wanneer heb ik een WEV-taxatie nodig?",
    "Als u een youngtimer zakelijk rijdt, betaalt u bijtelling over de waarde in het economisch verkeer (WEV) in plaats van over de nieuwprijs. Die waarde moet u kunnen onderbouwen met een taxatierapport van een onafhankelijk taxateur.",
  ],
  [
    "Hoe vaak moet ik mijn klassieker opnieuw laten taxeren?",
    "De meeste verzekeraars vragen elke twee tot drie jaar een nieuw rapport. Met Mijn Garage krijgt u elke twee jaar automatisch een bijgewerkt, ondertekend rapport.",
  ],
];

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <>
      <section className="border-b border-line bg-mist">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-12 md:pt-14">
          <HeroIndeling
            tekst={
              <>
          <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-extrabold leading-[1.02] tracking-tight">
            Wat is uw auto waard?
          </h1>
          <p className="mt-4 max-w-2xl text-xl text-ink/80">
            Vul uw kenteken in. U ziet direct uw auto zoals de RDW hem kent, en kiest daarna of u een gratis
            indicatie wilt of een onderbouwd waarderapport, bijvoorbeeld voor uw verzekeraar, de Belastingdienst
            of de verkoop.
          </p>
          <div className="mt-8">
            <WaardeFlow />
          </div>
          <div className="mt-8 max-w-2xl rounded-lg border border-line bg-white px-4 py-3">
            <TaxateursRij donker />
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink">
              {["Gratis starten zonder account", "Ruim 19.800 voertuigen getaxeerd", "Ingeschreven bij VRT en RETM"].map((t) => (
                <li key={t} className="flex gap-1.5">
                  <span aria-hidden className="font-bold text-ok">✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
              </>
            }
            foto={
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-[0_12px_40px_rgba(21,32,43,0.25)]">
                <Image
                  src={BEELDEN.hero.src}
                  alt={BEELDEN.hero.alt}
                  fill
                  priority
                  placeholder="blur"
                  sizes="(min-width: 1024px) 600px, 100vw"
                  className="object-cover object-[50%_60%]"
                />
              </div>
            }
          />
        </div>
      </section>

      <section aria-labelledby="hoe" className="mx-auto max-w-6xl px-5 pt-20">
        <h2 id="hoe" className="font-display text-3xl font-bold">Zo komen we tot een waarde</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {[
            ["Kenteken", "We halen bouwjaar, uitvoering, nieuwprijs en APK op uit het register van de RDW."],
            ["Marktonderzoek", "We zoeken vergelijkbare auto's die te koop staan in Nederland, Duitsland en België, en veilingresultaten van dezelfde uitvoering."],
            ["Uw auto", `Kilometerstand, onderhoud en staat bepalen waar uw auto binnen die markt valt. ${bijUitgebreid("Bij het uitgebreide rapport kijkt een taxateur mee.", "Bij een taxatie op locatie beoordeelt een taxateur uw auto zelf.")}`],
          ].map(([titel, tekst], i) => (
            <li key={titel} className="border-t-[3px] border-ink pt-4">
              <p className="font-display text-sm font-bold text-ink-soft">Stap {i + 1}</p>
              <h3 className="mt-1 text-xl font-semibold">{titel}</h3>
              <p className="mt-2 text-ink-soft">{tekst}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="rapporten" aria-labelledby="rapporten-titel" className="mx-auto max-w-6xl px-5 pt-24">
        <h2 id="rapporten-titel" className="font-display text-3xl font-bold">{bijUitgebreid("Vier", "Drie")} rapporten, van indicatie tot taxatie</h2>
        <div className="mt-8 overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full min-w-[720px] text-left">
            <thead className="border-b border-line bg-mist/60 text-sm text-ink-soft">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Rapport</th>
                <th scope="col" className="px-5 py-3 font-semibold">Wanneer kiest u dit</th>
                <th scope="col" className="px-5 py-3 font-semibold">Geschikt voor verzekeraar en Belastingdienst</th>
                <th scope="col" className="px-5 py-3 text-right font-semibold">Prijs <BtwLabel /></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {AANBOD.map((p) => (
                <tr key={p.id}>
                  <th scope="row" className="px-5 py-4 align-top font-semibold">
                    {p.naam}
                    <span className="block text-sm font-normal text-ink-soft">
                      {p.levertijd}
                      {p.spoedEx ? (
                        <>
                          , spoed <Prijs ex={p.spoedEx} label={false} />
                        </>
                      ) : null}
                    </span>
                  </th>
                  <td className="px-5 py-4 align-top text-ink-soft">{p.voorWie}</td>
                  <td className="px-5 py-4 align-top">{p.ondertekend ? "Ja, ondertekend door taxateur" : "Nee, indicatief"}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-right align-top font-display text-lg font-bold">{p.ex ? <Prijs ex={p.ex} vanaf={p.vanaf} /> : p.prijs}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center justify-end gap-3 border-t border-line bg-mist/40 px-5 py-3">
            <span className="hidden text-sm text-ink-soft sm:inline">Prijzen tonen</span>
            <BtwSchakelaar />
          </div>
        </div>
        <p className="mt-4 text-ink-soft">
          {bijUitgebreid("De uitgebreide rapporten en de", "De")} taxaties op locatie worden verzorgd door de beëdigde taxateurs van{" "}
          <Link href="/taxateurs/mtn" className="text-eu underline underline-offset-4">
            Motorvoertuigentaxaties Nederland
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="faq" className="mx-auto max-w-3xl px-5 pt-24">
        <h2 id="faq" className="font-display text-3xl font-bold">Veelgestelde vragen</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="cursor-pointer list-none text-lg font-semibold marker:hidden">
                <span className="mr-3 inline-block w-4 text-ink-soft group-open:rotate-90">›</span>
                {q}
              </summary>
              <p className="mt-3 pl-7 text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-6">
          <Link href="/veelgestelde-vragen" className="text-eu underline underline-offset-4">
            Alle vragen over waarde, taxatie en bijtelling
          </Link>
        </p>
      </section>

      <Suspense fallback={null}>
        <LaatsteNieuws />
      </Suspense>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
