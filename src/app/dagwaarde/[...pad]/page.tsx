import { MODELTEKSTEN } from "@/lib/modelteksten";
import { MODELINFO } from "@/lib/modelinfo";
import { ModelInfo } from "@/components/ModelInfo";
import { Suspense } from "react";
import { AantalNL, ModelMarkt, prijsbandVoor } from "@/components/ModelMarkt";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GENERATIES, generatiesVanMerk, meervoudModel, merken, naam, pad, slugify, type Generatie } from "@/lib/modellen";
import { PEILJAAR, youngtimerGrens } from "@/lib/fiscaal";
import { EX_BTW, OP_LOCATIE_VANAF_EX, prijsTekst } from "@/lib/tarieven";
import { StartBlok } from "@/components/StartBlok";
import { paginaMetadata } from "@/lib/seo";
import { bijUitgebreid } from "@/lib/aanbod";
import { euro } from "@/lib/euro";

export function generateStaticParams() {
  const modellen = GENERATIES.map((g) => ({ pad: pad(g) }));
  const merkPaden = [...merken().keys()].map((m) => ({ pad: [m] }));
  return [...merkPaden, ...modellen];
}

function vind(p: string[]): Generatie | undefined {
  return GENERATIES.find((g) => pad(g).join("/") === p.join("/"));
}

const meervoud = (c: Generatie["categorie"]) => (c === "motor" ? "motoren" : c === "camper" ? "campers" : "auto's");

export async function generateMetadata({ params }: PageProps<"/dagwaarde/[...pad]">): Promise<Metadata> {
  const p = (await params).pad;
  if (p.length === 1) {
    const gens = generatiesVanMerk(p[0]);
    if (!gens.length) return {};
    const m = gens[0].merk;
    return paginaMetadata(
      `/dagwaarde/${p[0]}`,
      `Dagwaarde ${m}: klassiekers en youngtimers taxeren`,
      `Wat is uw ${m} waard? Dagwaarde en taxatie per model en generatie, voor verzekering, verkoop of WEV.`,
    );
  }
  const g = vind(p);
  if (!g) return {};
  const n = naam(g);
  const url = `/dagwaarde/${p.join("/")}`;
  // Met een prijsband staat het antwoord al in het zoekresultaat; zelfde cache en cijfers als op de pagina zelf.
  const prijs = await prijsbandVoor(g);
  if (prijs)
    return paginaMetadata(
      url,
      `${n} waarde: ${euro(prijs.laag)} tot ${euro(prijs.hoog)}`,
      `Wat is een ${n} (${g.vanaf}-${g.tot}) waard? Middenwaarde ${euro(prijs.midden)} op basis van ${prijs.waarnemingen} prijzen. Met bouwjaren, aantal in Nederland, uitvoeringen en kooptips.`,
    );
  if (MODELINFO[p.join("/")])
    return paginaMetadata(
      url,
      `${n}: waarde, geschiedenis en uitvoeringen (${g.vanaf}-${g.tot})`,
      `Wat is een ${n} waard? Actuele prijzen, aantal in Nederland per bouwjaar, geschiedenis, tijdlijn van alle modellen, motoren, actiemodellen en veilingrecords.`,
    );
  return paginaMetadata(
    url,
    `${n} waarde en dagwaarde (${g.vanaf}-${g.tot}) | Prijs, taxatie en kopen`,
    `Wat is een ${n} waard? Actuele marktwaarde, aantal in Nederland per bouwjaar, uitvoeringen, waar u op let bij kopen en taxatie voor verzekering of bijtelling.`,
  );
}

function faqVoor(g: Generatie): [string, string][] {
  const n = naam(g);
  const grens = youngtimerGrens(PEILJAAR).jaren;
  const yt = PEILJAAR - grens;
  const lijst: [string, string][] = [
    [`Wat is een ${n} waard?`, `Dat hangt vooral af van ${g.letOp.slice(0, 2).map((x) => x.toLowerCase()).join(" en ")}. Vul uw kenteken in voor een gratis indicatie op basis van vergelijkbare ${meervoud(g.categorie)} die nu te koop staan.`],
    [`Waar let een taxateur op bij een ${n}?`, `Onder meer: ${g.letOp.map((x) => x.toLowerCase()).join("; ")}. Een complete onderhoudshistorie en originele staat verhogen de waarde.`],
    [`Heb ik een taxatierapport nodig voor mijn ${n}?`, `Voor een klassiekerverzekering met vaste verzekerde waarde vraagt de verzekeraar vrijwel altijd een taxatierapport. Zonder rapport krijgt u bij schade of diefstal vaak alleen de dagwaarde vergoed.`],
    [`Wat kost een taxatie van een ${n}?`, `Een online waarderapport kost ${prijsTekst(EX_BTW.basis)}. ${bijUitgebreid(`Een uitgebreid waarderapport, beoordeeld door een ervaren autowaardespecialist, kost ${prijsTekst(EX_BTW.online)}. `, "")}Een taxatie op locatie, waarbij een beëdigd taxateur bij u langskomt en het rapport ondertekent, kost ${prijsTekst(OP_LOCATIE_VANAF_EX, { vanaf: true })}.`],
    [`Hoe vaak moet ik mijn ${n} opnieuw laten taxeren?`, `De meeste verzekeraars vragen elke twee tot drie jaar een nieuw rapport. Met Mijn Garage krijgt u elke twee jaar automatisch een bijgewerkt, ondertekend rapport.`],
  ];
  if (g.segment === "greentimer") {
    lijst[2] = [
      `Heb ik een taxatierapport nodig voor mijn ${n}?`,
      `Voor de bijtelling niet: ook onder de greentimerregeling telt de oorspronkelijke cataloguswaarde. Een taxatierapport is wel nuttig als u de werkelijke waarde moet onderbouwen, bijvoorbeeld bij verkoop, schade of een verdeling. Bij een elektrische auto hoort daar de conditie van de accu bij.`,
    ];
    lijst.splice(2, 0, [
      `Valt een ${n} onder de greentimerregeling?`,
      `De greentimerregeling uit het Belastingplan 2027 geldt vanaf 2029 voor volledig elektrische auto's van 5 tot 8 jaar oud met een oorspronkelijke catalogusprijs onder € 65.000. Of een ${n} daaronder valt, hangt af van de datum van eerste toelating en de catalogusprijs.`,
    ]);
  } else if (g.categorie === "camper") {
    // Campers en klassieke bedrijfswagens: geen youngtimerregeling, campers alleen op locatie.
    lijst[3] = [
      `Wat kost een taxatie van een ${n}?`,
      `Een camper taxeren wij alleen op locatie: de opbouw, de inrichting en de installaties zijn op foto's niet goed te beoordelen. Een taxatie op locatie kost vanaf ${prijsTekst(EX_BTW.buscamper)} voor een buscamper.${bijUitgebreid(` Een gesloten bestelwagen of bus zonder camperinrichting kan ook met een uitgebreid waarderapport (${prijsTekst(EX_BTW.online)}).`, "")}`,
    ];
    lijst.splice(3, 0, [
      `Betaal ik motorrijtuigenbelasting voor mijn ${n}?`,
      `Voertuigen van 40 jaar en ouder zijn vrijgesteld van motorrijtuigenbelasting. Voor jongere ${meervoud(g.categorie)} hangt het tarief af van onder meer het gewicht, de brandstof en of het voertuig als kampeerauto of als bestelauto is geregistreerd.`,
    ]);
  } else if (g.segment === "klassieke-bedrijfswagen") {
    // Pick-ups en andere klassieke bedrijfswagens zonder camperinrichting: geen youngtimerregeling.
    lijst.splice(2, 0, [
      `Betaal ik motorrijtuigenbelasting voor mijn ${n}?`,
      `Voertuigen van 40 jaar en ouder zijn vrijgesteld van motorrijtuigenbelasting. ${g.tot <= PEILJAAR - 40 ? `Alle ${meervoudModel(n)} zijn inmiddels zo oud.` : g.vanaf <= PEILJAAR - 40 ? `In ${PEILJAAR} geldt dat voor exemplaren met bouwjaar ${PEILJAAR - 40} of eerder.` : `De ${n} is daarvoor nog te jong.`}`,
    ]);
  } else if (g.categorie === "motor") {
    lijst.splice(2, 0, [
      `Betaal ik motorrijtuigenbelasting voor mijn ${n}?`,
      `Motoren van 40 jaar en ouder zijn vrijgesteld van motorrijtuigenbelasting. ${g.tot <= PEILJAAR - 40 ? `Alle ${meervoudModel(n)} zijn inmiddels zo oud.` : g.vanaf <= PEILJAAR - 40 ? `In ${PEILJAAR} geldt dat voor exemplaren met bouwjaar ${PEILJAAR - 40} of eerder.` : `De ${n} is daarvoor nog te jong.`}`,
    ]);
  } else {
    lijst.splice(2, 0, [
      `Valt een ${n} onder de youngtimerregeling?`,
      g.vanaf <= yt
        ? `In ${PEILJAAR} geldt de regeling voor auto's van ${grens} jaar en ouder, dus een ${n} met bouwjaar ${yt} of eerder. Rijdt u hem zakelijk, dan betaalt u 35% bijtelling over de waarde in het economisch verkeer. Die waarde onderbouwt u met een taxatierapport.`
        : `In ${PEILJAAR} geldt de regeling voor auto's van ${grens} jaar en ouder. De ${n} is daarvoor nog te jong.`,
    ]);
  }
  return lijst;
}

function MerkPagina({ merkSlug }: { merkSlug: string }) {
  const gens = generatiesVanMerk(merkSlug);
  if (!gens.length) notFound();
  const m = gens[0].merk;
  const faq: [string, string][] = [
    [`Wat is mijn ${m} waard?`, `Vul uw kenteken in voor een gratis indicatie. Voor klassiekers en youngtimers vergelijken wij uw ${m} met vergelijkbare exemplaren die te koop staan en met veilingresultaten.`],
    [`Waar laat ik een klassieke ${m} taxeren?`, ("Een beëdigd taxateur komt bij u langs, bekijkt de auto en ondertekent het rapport. Dat kan in heel Nederland.")],
  ];
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <article className="mx-auto max-w-3xl px-5 pt-12">
      <nav className="text-sm text-ink-soft" aria-label="Kruimelpad"><Link href="/dagwaarde" className="underline underline-offset-2">Dagwaarde per model</Link></nav>
      <h1 className="font-display mt-2 text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-tight tracking-tight">Dagwaarde en taxatie {m}</h1>
      <p className="mt-6 text-lg leading-relaxed text-ink/85">
        Kies uw model en generatie voor bouwjaren, youngtimerstatus en waar een taxateur op let. Of vul direct uw kenteken in voor een gratis indicatie.
      </p>
      <ul className="mt-8 divide-y divide-line rounded-lg border border-line bg-white">
        {gens.map((g) => (
          <li key={pad(g).join("/")} className="flex items-baseline justify-between gap-4 px-5 py-3">
            <Link href={`/dagwaarde/${pad(g).join("/")}`} className="font-semibold text-eu underline underline-offset-4">{naam(g)}</Link>
            <span className="text-sm text-ink-soft">{g.vanaf}–{g.tot}</span>
          </li>
        ))}
      </ul>
      <StartBlok titel={`Wat is uw ${m} waard?`} />
      <h2 className="font-display mt-14 text-2xl font-bold">Veelgestelde vragen over {m}</h2>
      <Faq items={faq} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}

/** Tekstlinks naar de taxatiepagina's die bij dit soort voertuig passen. */
function Situaties({ g }: { g: Generatie }) {
  const auto = g.categorie === "auto" && g.segment !== "klassieke-bedrijfswagen" && g.segment !== "greentimer";
  const links: [string, string][] = [
    ...(g.categorie === "motor" ? ([["/taxatie/motor", "Motor laten taxeren"]] as [string, string][]) : []),
    ...(g.categorie === "camper" ? ([["/taxatie/camper", "Camper laten taxeren"]] as [string, string][]) : []),
    ...(auto ? ([["/taxatie/oldtimer", "Oldtimer of klassieker laten taxeren"], ["/taxatie/belastingdienst", "WEV-taxatie voor de Belastingdienst"]] as [string, string][]) : []),
    ["/taxatie/verzekering", "Taxatie voor de verzekering"],
    ["/taxatie/kosten", "Wat kost een taxatie?"],
  ];
  return (
    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
      {links.map(([href, label]) => <li key={href}><Link href={href} className="text-eu underline underline-offset-4">{label}</Link></li>)}
    </ul>
  );
}

function Faq({ items }: { items: [string, string][] }) {
  return (
    <div className="mt-4 divide-y divide-line border-y border-line">
      {items.map(([q, a]) => (
        <details key={q} className="py-4">
          <summary className="cursor-pointer text-lg font-semibold">{q}</summary>
          <p className="mt-2 text-ink-soft">{a}</p>
        </details>
      ))}
    </div>
  );
}

export default async function Page({ params }: PageProps<"/dagwaarde/[...pad]">) {
  const p = (await params).pad;
  if (p.length === 1) return <MerkPagina merkSlug={p[0]} />;
  const g = vind(p);
  if (!g) notFound();
  const n = naam(g);
  const grens = youngtimerGrens(PEILJAAR).jaren;
  const info = MODELINFO[pad(g).join("/")];
  const faq = [...faqVoor(g), ...(info?.faq ?? [])];
  const tekst = MODELTEKSTEN[pad(g).join("/")];
  const verwant = GENERATIES.filter((x) => x.merk === g.merk && x !== g).slice(0, 6);
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };

  return (
    <article className="mx-auto max-w-3xl px-5 pt-12">
      <nav className="text-sm text-ink-soft" aria-label="Kruimelpad">
        <Link href="/dagwaarde" className="underline underline-offset-2">Dagwaarde per model</Link>
        {" › "}
        <Link href={`/dagwaarde/${slugify(g.merk)}`} className="underline underline-offset-2">{g.merk}</Link>
      </nav>
      <h1 className="font-display mt-2 text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-tight tracking-tight">Dagwaarde en taxatie {n}</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink/85">{g.kenmerk}</p>
      {info && (
        <p className="mt-3">
          <a href="#modelinfo" className="text-eu underline underline-offset-4">
            Lees ook de geschiedenis, alle uitvoeringen en de veilingrecords
          </a>
        </p>
      )}
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 rounded-lg border border-line bg-white p-5 sm:grid-cols-4">
        <div><dt className="text-sm text-ink-soft">Bouwjaren</dt><dd className="font-semibold">{g.vanaf} – {g.tot}</dd></div>
        <div><dt className="text-sm text-ink-soft">Uitvoeringen</dt><dd className="font-semibold">{g.carrosserie.join(", ")}</dd></div>
        {g.segment === "greentimer" ? (
          <div><dt className="text-sm text-ink-soft">Greentimer</dt><dd className="font-semibold">vanaf 2029, 5 tot 8 jaar oud</dd></div>
        ) : g.categorie === "auto" && g.segment !== "klassieke-bedrijfswagen" ? (
          <div><dt className="text-sm text-ink-soft">Youngtimer in {PEILJAAR}</dt><dd className="font-semibold">bouwjaar t/m {PEILJAAR - grens}</dd></div>
        ) : (
          <div><dt className="text-sm text-ink-soft">Leeftijd in {PEILJAAR}</dt><dd className="font-semibold">{PEILJAAR - g.tot} tot {PEILJAAR - g.vanaf} jaar</dd></div>
        )}
        <div><dt className="text-sm text-ink-soft">Nog in Nederland</dt><dd className="font-semibold"><Suspense fallback="…"><AantalNL g={g} /></Suspense></dd></div>
      </dl>
      <Suspense fallback={null}>
        <ModelMarkt g={g} />
      </Suspense>
      {tekst && (
        <>
          <h2 className="font-display mt-10 text-2xl font-bold">Welke uitvoeringen van de {n} zijn er?</h2>
          <dl className="mt-4 space-y-3">
            {tekst.uitvoeringen.map(([k, v]) => (
              <div key={k} className="border-l-4 border-plate pl-3">
                <dt className="font-semibold">{k}</dt>
                <dd className="text-ink/85">{v}</dd>
              </div>
            ))}
          </dl>
          <h2 className="font-display mt-10 text-2xl font-bold">Een {n} kopen of verkopen: waar let u op?</h2>
          <ul className="mt-4 list-disc space-y-1 pl-6 text-lg text-ink/85">
            {tekst.kopen.map((x) => <li key={x}>{x}</li>)}
          </ul>
          <h2 className="font-display mt-10 text-2xl font-bold">Een {n} verzekeren of laten taxeren</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/85">{tekst.verzekeren}</p>
        </>
      )}
      <h2 className="font-display mt-10 text-2xl font-bold">Wat bepaalt de waarde van een {n}?</h2>
      <ul className="mt-4 list-disc space-y-1 pl-6 text-lg text-ink/85">
        {g.letOp.map((x) => <li key={x}>{x}</li>)}
      </ul>
      <p className="mt-4 text-lg leading-relaxed text-ink/85">
        Vul uw kenteken in voor een gratis indicatie. Heeft u een rapport nodig voor uw verzekeraar of de Belastingdienst, kies dan een taxatie op locatie, ondertekend door een beëdigd taxateur.
      </p>
      <Situaties g={g} />
      <StartBlok titel={`Wat is uw ${g.model} waard?`} tekst={`Vul het kenteken van uw ${g.model} in. U ziet direct de gegevens van de RDW en kiest daarna of u een gratis indicatie, een onderbouwd waarderapport of een taxatie door een beëdigd taxateur wilt.`} />
      {info && <ModelInfo info={info} naam={info.weergave ?? (g.generatie ? n : g.model)} />}
      <h2 className="font-display mt-14 text-2xl font-bold">Veelgestelde vragen over de {n}</h2>
      <Faq items={faq} />
      {verwant.length > 0 && (
        <>
          <h2 className="font-display mt-12 text-xl font-bold">Meer van {g.merk}</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {verwant.map((x) => <li key={pad(x).join("/")}><Link href={`/dagwaarde/${pad(x).join("/")}`} className="text-eu underline underline-offset-4">{naam(x)}</Link></li>)}
          </ul>
        </>
      )}
      {info && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: info.kop,
              about: { "@type": "Car", name: n, brand: { "@type": "Brand", name: g.merk }, productionDate: `${g.vanaf}/${g.tot}` },
              dateModified: info.bijgewerkt,
              inLanguage: "nl-NL",
              publisher: { "@type": "Organization", name: "AutoWaardeRapport.nl", url: "https://autowaarderapport.nl" },
              citation: info.bronnen.map((b) => b.url),
            }),
          }}
        />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}
