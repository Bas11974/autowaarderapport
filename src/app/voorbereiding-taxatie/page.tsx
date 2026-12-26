import type { Metadata } from "next";
import Link from "next/link";
import { paginaMetadata } from "@/lib/seo";
import { UITGEBREID_TE_KOOP } from "@/lib/aanbod";

export const metadata: Metadata = paginaMetadata(
  "/voorbereiding-taxatie",
  "Voorbereiden op een autotaxatie: checklist met documenten",
  "Wat legt u klaar voor een autotaxatie? Checklist met kentekenbewijs, onderhoudsboekje, facturen, sleutels, eerdere taxaties en restauratiefoto's.",
);

type Groep = { titel: string; intro: string; punten: [string, string][] };

const GROEPEN: Groep[] = [
  {
    titel: "Papieren van de auto",
    intro: "Hiermee stelt de taxateur vast om welke auto het gaat.",
    punten: [
      ["Kentekenbewijs", "De kentekencard, of de oude papieren delen. Bij een auto zonder Nederlands kenteken: de buitenlandse papieren."],
      ["Aankoopnota", "De factuur of koopovereenkomst, met datum, kilometerstand en prijs."],
      ["APK-rapporten", "Ook oudere rapporten. Daarop staan adviespunten en vaak de kilometerstand."],
      ["Importpapieren", "Bij een geïmporteerde auto: buitenlandse kentekenpapieren en eventuele BPM-stukken."],
    ],
  },
  {
    titel: "Onderhoud en historie",
    intro: "Aantoonbaar onderhoud maakt de onderbouwing van de waarde sterker.",
    punten: [
      ["Onderhoudsboekje", "Met stempels, of een uitdraai van het digitale onderhoud van de dealer."],
      ["Facturen", "Van onderhoud, reparaties en grote onderdelen, zoals distributieriem, koppeling, versnellingsbak of banden."],
      ["Eerdere taxatierapporten", "Ook als ze verlopen zijn. Ze laten zien hoe staat en waarde zich hebben ontwikkeld."],
      ["Schadeverleden", "Schaderapporten en facturen van het herstel, zodat duidelijk is wat er is gebeurd en hoe het is opgelost."],
    ],
  },
  {
    titel: "Restauratie en herstelwerk",
    intro: "Veel van dit werk is later niet meer te zien. Met foto's en facturen kunt u het toch laten zien.",
    punten: [
      ["Foto's van het werk", "Van voor, tijdens en na de restauratie, liefst met datum."],
      ["Facturen en specificaties", "Van plaatwerk, spuitwerk, motorrevisie en interieur, met de naam van het bedrijf."],
      ["Eigen werk", "Een lijst van wat u zelf heeft gedaan, met de bonnen van de onderdelen."],
      ["Naslagwerk", "Documentatie over de oorspronkelijke uitvoering, zoals folders, een certificaat van de fabrikant of gegevens van de merkenclub."],
    ],
  },
  {
    titel: "Sleutels, onderdelen en accessoires",
    intro: "Compleetheid telt mee, zeker bij klassiekers.",
    punten: [
      ["Alle sleutels", "Ook de reservesleutel en eventuele codekaarten."],
      ["Instructieboekjes", "Handleidingen, het originele mapje en de radiocode."],
      ["Losse onderdelen", "Originele velgen, een hardtop, de originele radio of andere vervangen onderdelen die u heeft bewaard."],
      ["Aanpassingen", "Facturen en eventuele keuringspapieren, bijvoorbeeld van een gasinstallatie, trekhaak of ander onderstel."],
    ],
  },
];

const OP_LOCATIE: [string, string][] = [
  ["Schoon en droog", "Was de auto vooraf en ruim het interieur en de kofferbak leeg."],
  ["Goed bereikbaar", "Zorg voor ruimte om de auto heen en voldoende licht. Haal de hoes er vooraf af."],
  ["Startklaar", "Controleer of de accu geladen is, zodat de motor kan starten en de kilometerstand leesbaar is."],
  ["Bekende gebreken", "Schrijf ze op en meld ze. Dan wegen ze op de juiste manier mee."],
];

const ONLINE: [string, string][] = [
  // Foto's en documenten horen bij het uitgebreid waarderapport.
  ...(UITGEBREID_TE_KOOP
    ? ([
      ["Papieren fotograferen", "Maak van de belangrijkste documenten een scherpe foto. U uploadt ze bij \"Facturen en documenten\"."],
      ["Foto's van de auto", "Volg onze instructie met een voorbeeld per foto."],
      ] as [string, string][])
    : []),
  ["Kilometerstand", "Zet het contact aan en noteer de stand van dat moment."],
];

function Checklist({ punten }: { punten: [string, string][] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {punten.map(([k, t]) => (
        <li key={k} className="flex gap-3">
          <span aria-hidden="true" className="font-bold text-ok">✓</span>
          <span>
            <strong>{k}:</strong> {t}
          </span>
        </li>
      ))}
    </ul>
  );
}

const link = "font-semibold text-eu underline underline-offset-4";

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-5 pt-12">
      <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-tight tracking-tight">Goed voorbereid op uw taxatie</h1>
      <p className="mt-6 text-lg leading-relaxed text-ink/85">
        Voor een autotaxatie legt u het kentekenbewijs, het onderhoudsboekje, facturen, alle sleutels en eerdere taxatierapporten klaar. Is de auto gerestaureerd, dan horen daar foto&apos;s en facturen van
        het werk bij. Hoe meer u kunt aantonen, hoe beter de taxateur de waarde kan onderbouwen.
      </p>
      <p className="mt-4 text-lg leading-relaxed text-ink/85">Heeft u niet alles? Dat is geen probleem. De taxatie kan gewoon doorgaan; leg klaar wat u heeft.</p>

      {GROEPEN.map((g) => (
        <section key={g.titel} className="mt-8 rounded-lg border border-line bg-white p-6">
          <h2 className="font-display text-2xl font-bold">{g.titel}</h2>
          <p className="mt-2 text-ink/85">{g.intro}</p>
          <Checklist punten={g.punten} />
        </section>
      ))}

      <h2 className="mt-12 font-display text-3xl font-bold">Komt de taxateur bij u langs?</h2>
      <Checklist punten={OP_LOCATIE} />
      <p className="mt-4">
        <Link href="/taxatie/fysiek" className={link}>Meer over een taxatie op locatie</Link>
      </p>

      <h2 className="mt-12 font-display text-3xl font-bold">Vraagt u het rapport online aan?</h2>
      <Checklist punten={ONLINE} />
      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {UITGEBREID_TE_KOOP && <Link href="/fotos-voor-taxatie" className={link}>Foto&apos;s maken, met voorbeelden</Link>}
        <Link href="/waarderapport" className={link}>Uitleg online waarderapport</Link>
        {UITGEBREID_TE_KOOP && <Link href="/uitgebreid-waarderapport" className={link}>Uitleg uitgebreid waarderapport</Link>}
      </p>

      <section className="mt-12 rounded-lg bg-mist p-6">
        <h2 className="font-display text-xl font-bold">Let op uw privacy</h2>
        <p className="mt-2">Staan er persoonlijke gegevens op een document die niet nodig zijn, zoals een burgerservicenummer of rekeningnummer? Dek die af voordat u een foto uploadt.</p>
      </section>

      <Link href="/#kenteken" className="mt-10 inline-block rounded-md bg-plate px-7 py-3.5 text-lg font-semibold text-ink shadow-[inset_0_0_0_2px_var(--color-ink)] hover:bg-plate-deep">
        Vul uw kenteken in
      </Link>
    </article>
  );
}
