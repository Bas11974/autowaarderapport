import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { paginaMetadata } from "@/lib/seo";
import { UITGEBREID_TE_KOOP } from "@/lib/aanbod";

export const metadata: Metadata = paginaMetadata(
  "/fotos-voor-taxatie",
  "Foto's maken voor uw uitgebreid waarderapport: instructie met voorbeelden",
  "Goed voorbereid uw uitgebreid waarderapport aanvragen? Bekijk per foto wat de autowaardespecialist nodig heeft, met voorbeeldfoto's van echte auto's en tips om het in één keer goed te doen.",
);

const MAP = "/fotos-voor-taxatie";

type Voorbeeld = { bestand: string; b: number; h: number; alt: string; bijschrift: string };
type Stap = {
  id: string;
  titel: string;
  verplicht: boolean;
  uitleg: string;
  tips: string[];
  voorbeelden: Voorbeeld[];
};

const v = (bestand: string, b: number, h: number, alt: string, bijschrift: string): Voorbeeld => ({ bestand, b, h, alt, bijschrift });
const liggend = (bestand: string, alt: string, bijschrift: string) => v(bestand, 1600, 1200, alt, bijschrift);
const staand = (bestand: string, alt: string, bijschrift: string) => v(bestand, 1200, 1600, alt, bijschrift);

const HOEKEN: Stap[] = [
  {
    id: "linksvoor",
    titel: "Linksvoor, schuin",
    verplicht: true,
    uitleg: "Ga op de hoek linksvoor staan, zodat de voorkant en de hele linkerzijde in beeld zijn.",
    tips: ["Loop een paar stappen achteruit, de bumper en het achterwiel moeten in beeld", "Fotografeer op ooghoogte of iets lager"],
    voorbeelden: [liggend("golf-schuin-linksvoor.webp", "Zwarte Volkswagen Golf schuin van linksvoor gefotografeerd", "Linksvoor: voorkant en linkerzijde in één beeld")],
  },
  {
    id: "rechtsvoor",
    titel: "Rechtsvoor, schuin",
    verplicht: true,
    uitleg: "Dezelfde foto vanaf de hoek rechtsvoor.",
    tips: ["Let op spiegelingen in de lak, die kunnen deuken verbergen"],
    voorbeelden: [liggend("golf-schuin-rechtsvoor.webp", "Zwarte Volkswagen Golf schuin van rechtsvoor gefotografeerd", "Rechtsvoor")],
  },
  {
    id: "linksachter",
    titel: "Linksachter, schuin",
    verplicht: true,
    uitleg: "Vanaf de hoek linksachter, met de achterkant en de linkerzijde in beeld.",
    tips: ["Zet de auto vrij, zodat er geen andere auto half voor staat"],
    voorbeelden: [liggend("golf-schuin-linksachter.webp", "Zwarte Volkswagen Golf schuin van linksachter gefotografeerd", "Linksachter")],
  },
  {
    id: "rechtsachter",
    titel: "Rechtsachter, schuin",
    verplicht: true,
    uitleg: "Vanaf de hoek rechtsachter, met de achterkant en de rechterzijde in beeld.",
    tips: ["Op deze foto's vallen kleurverschillen tussen panelen en ongelijke naden snel op"],
    voorbeelden: [liggend("golf-schuin-rechtsachter.webp", "Zwarte Volkswagen Golf schuin van rechtsachter gefotografeerd", "Rechtsachter")],
  },
];

const INTERIEUR_EN_TECHNIEK: Stap[] = [
  {
    id: "teller",
    titel: "Kilometerteller",
    verplicht: true,
    uitleg: "Zet het contact aan, zodat het display oplicht en de kilometerstand goed leesbaar is.",
    tips: [
      "Fotografeer recht van voren, zonder spiegeling in het glas",
      "Brandt er een waarschuwingslampje terwijl de motor draait? Maak daar een aparte foto van. De autowaardespecialist ziet het liever vooraf dan achteraf",
    ],
    voorbeelden: [
      v("kilometerteller-contact-aan.webp", 1600, 914, "Instrumentenpaneel met leesbare kilometerstand, contact aan", "Kilometerstand leesbaar, contact aan"),
      v("motorstoringslampje.webp", 1600, 1600, "Oranje motorstoringslampje in de toerenteller", "Brandend lampje: apart fotograferen"),
    ],
  },
  {
    id: "dashboard",
    titel: "Dashboard en voorstoelen",
    verplicht: true,
    uitleg: "Een overzicht van het dashboard, en de voorstoelen door het open portier aan de bestuurderskant.",
    tips: ["Fotografeer de bestuurdersstoel van opzij: slijtage aan de zijwang zegt veel over het gebruik", "Neem de hemelbekleding mee in beeld"],
    voorbeelden: [
      liggend("dashboard-interieur.webp", "Dashboard en middenconsole van een Volkswagen Golf", "Dashboard en middenconsole"),
      staand("voorstoelen-hemel.webp", "Voorstoelen en hemelbekleding gefotografeerd door het open portier", "Voorstoelen en hemel door het open portier"),
    ],
  },
  {
    id: "achterbank",
    titel: "Achterbank",
    verplicht: true,
    uitleg: "De achterbank door het open achterportier. Bij een tweezitter fotografeert u de ruimte achter de stoelen.",
    tips: ["Haal losse spullen weg, zodat de zitting en de vloer zichtbaar zijn"],
    voorbeelden: [staand("achterbank.webp", "Achterbank gefotografeerd door het open achterportier", "Achterbank door het open portier")],
  },
  {
    id: "motor",
    titel: "Motorruimte",
    verplicht: true,
    uitleg: "Met de motorkap open, het motorblok goed belicht.",
    tips: ["Lekkages, losse leidingen en beschadigde kabelbomen vallen zo op", "Fotografeer bij daglicht of gebruik de zaklamp van uw telefoon"],
    voorbeelden: [liggend("motorruimte.webp", "Motorruimte met open motorkap", "Motorruimte met open motorkap")],
  },
  {
    id: "kofferbak",
    titel: "Kofferbak",
    verplicht: true,
    uitleg: "De kofferbak leeg en open, met de vloer en de zijwanden zichtbaar.",
    tips: ["Zit er een reservewielkuip onder de vloer? Til de vloer op en maak daar ook een foto van"],
    voorbeelden: [liggend("kofferbak-leeg.webp", "Lege kofferbak met vloer, zijwanden en hoedenplank in beeld", "Lege kofferbak")],
  },
  {
    id: "chassisnummer",
    titel: "Chassisnummer of typeplaatje",
    verplicht: true,
    uitleg:
      "Het chassisnummer (VIN) zit bij de meeste auto's onder in de voorruit, ingeslagen in de carrosserie of op een plaatje in de deurstijl. De autowaardespecialist controleert daarmee of de foto's bij het kenteken horen.",
    tips: [
      "Alle 17 tekens moeten scherp en leesbaar zijn",
      "Spiegelt de voorruit? Fotografeer iets schuin of houd uw hand boven het glas",
      "Heeft uw auto een sticker met voertuiggegevens, bijvoorbeeld in de reservewielkuip of het onderhoudsboekje? Fotografeer die mee. Daarop staan uitvoering, motorcode, lakcode en fabrieksopties",
    ],
    voorbeelden: [
      liggend("chassisnummer-voorruit.webp", "Chassisnummer zichtbaar onder in de voorruit", "Chassisnummer achter de voorruit"),
      liggend("voertuiggegevens-sticker-kofferbak.webp", "Sticker met voertuiggegevens, motorcode, lakcode en opties in de kofferbak", "Sticker met uitvoering, motorcode en opties"),
    ],
  },
];

const AANVULLEND: Stap[] = [
  {
    id: "onderkant",
    titel: "Onderkant en dorpels",
    verplicht: false,
    uitleg:
      "Als dat lukt: de dorpels, de wielkasten en de onderkant. Bij oudere auto's is roest het belangrijkste punt voor de waarde. Een foto op de brug bij uw garage is ideaal.",
    tips: ["Gebruik de flitser of een zaklamp, onder de auto is het donker"],
    voorbeelden: [],
  },
  {
    id: "schade",
    titel: "Schade of gebreken",
    verplicht: false,
    uitleg:
      "Fotografeer elke deuk, kras, steenslag of roestplek apart en van dichtbij, één foto per plek. Maak er ook een foto van verder weg bij, zodat duidelijk is waar het zit.",
    tips: ["Een eerlijk beeld voorkomt vragen achteraf en geeft een rapport dat standhoudt bij uw verzekeraar"],
    voorbeelden: [
      liggend("detail-koplamp-krassen.webp", "Close-up van een koplamp met fijne krassen in het glas", "Krassen in het koplampglas"),
      staand("wiel-velg-band.webp", "Lichtmetalen velg met krassen, van opzij gefotografeerd", "Krassen in de velg"),
    ],
  },
  {
    id: "documenten",
    titel: "Kentekenbewijs, onderhoud en facturen",
    verplicht: false,
    uitleg:
      "Papieren onderbouwen de kilometerstand en de onderhoudshistorie. Elke beurt en elke APK legt de teller op een datum vast. In het voorbeeld loopt de stand netjes op van 44.800 km in 2020 naar 150.585 km bij de APK van 2024.",
    tips: [
      "Kentekenbewijs: voor- en achterkant. Dek de meldcode en het documentnummer af",
      "Onderhoudsboekje: alle ingevulde pagina's, met stempel, datum en kilometerstand leesbaar",
      "APK-rapporten van de afgelopen jaren, inclusief reparatiepunten",
      "Facturen van grote posten, zoals distributieriem, koppeling, remmen of een grote beurt",
      "Eerdere taxatierapporten, als u die heeft",
    ],
    voorbeelden: [
      v("kentekenbewijs-voorkant.webp", 1040, 670, "Voorkant van een kentekenbewijs, deel I", "Kentekenbewijs, voorkant"),
      staand("kentekenbewijs-achterkant.webp", "Achterkant van een kentekenbewijs met technische gegevens", "Kentekenbewijs, achterkant"),
      liggend("onderhoudsboekje-ingevuld.webp", "Ingevuld onderhoudsboekje met datum, kilometerstand en stempel van de garage", "Onderhoudsboekje met stempels"),
      staand("apk-keuringsrapporten.webp", "Drie APK-keuringsrapporten met oplopende tellerstand", "APK-rapporten van drie jaar"),
    ],
  },
  {
    id: "extra",
    titel: "Overige foto's: wielen, banden en zijaanzichten",
    verplicht: false,
    uitleg:
      "Alles wat de autowaardespecialist verder moet zien. Denk aan de vier wielen met het bandenprofiel, de auto recht van voren, achter en opzij, en extra's zoals een trekhaak, een tweede set wielen of complete instructieboekjes en sleutels.",
    tips: ["Draai bij de voorbanden het stuur iets in, dan ziet u het profiel beter", "Fotografeer elk wiel recht van opzij, zodat merk en maat van de band leesbaar zijn"],
    voorbeelden: [
      staand("bandenprofiel-close-up.webp", "Close-up van het loopvlak van een band met zichtbaar profiel", "Bandenprofiel van dichtbij"),
      liggend("golf-voorkant-recht.webp", "Volkswagen Golf recht van voren gefotografeerd", "Recht van voren"),
      liggend("golf-achterkant-recht.webp", "Volkswagen Golf recht van achteren gefotografeerd", "Recht van achteren"),
      liggend("golf-linkerzijde.webp", "Linkerzijde van een Volkswagen Golf", "Linkerzijde"),
      liggend("golf-rechterzijde.webp", "Rechterzijde van een Volkswagen Golf", "Rechterzijde"),
      liggend("instructieboekjes.webp", "Instructieboekje en handleiding van het infotainmentsysteem", "Instructieboekjes compleet"),
    ],
  },
];

const VOORBEREIDING = [
  ["Daglicht", "Fotografeer buiten bij daglicht, liefst bij bewolkt weer. Felle zon geeft harde schaduwen en spiegelingen, vooral op donkere lak. Een donkere garage werkt niet."],
  ["Schone auto", "Was de auto vooraf en ruim het interieur op. Vuil verbergt krassen, en een opgeruimde auto laat de echte staat zien."],
  ["Rustige plek", "Zet de auto vrij op een parkeerplaats of oprit, zodat er geen andere auto's voor of achter staan."],
  ["Liggend voor de overzichtsfoto's", "Houd uw telefoon horizontaal als de hele auto in beeld moet. Voor een wiel, stoel of detail mag staand wel."],
  ["Geen filters", "Gebruik geen filters, bewerkingen of portretmodus. De autowaardespecialist moet de echte kleur en staat zien."],
  ["Recent", "Maak de foto's niet langer dan een maand voor uw aanvraag."],
  ["Papieren klaarleggen", "Leg kentekenbewijs, onderhoudsboekje, APK-rapporten en facturen vooraf klaar, dan fotografeert u alles in één keer."],
] as const;

const FOUTEN = [
  ["Onscherp of te donker", "Vooral onder de wielkast of in de motorruimte. Gebruik de flitser of zaklamp en houd uw telefoon stil."],
  ["Te dichtbij voor een overzichtsfoto", "Bumpers of wielen vallen buiten beeld. Loop een paar stappen achteruit."],
  ["Onleesbaar chassisnummer", "Door spiegeling in de voorruit. Fotografeer iets schuin."],
  ["Kilometerteller zonder contact", "Dan blijft het display bij veel auto's uit."],
] as const;

const VERPLICHT = [...HOEKEN, ...INTERIEUR_EN_TECHNIEK];

function Foto({ vb, klein, href }: { vb: Voorbeeld; klein?: boolean; href?: string }) {
  return (
    <figure className="m-0">
      <a href={href ?? `${MAP}/${vb.bestand}`} {...(href ? {} : { target: "_blank", rel: "noopener" })} className="block overflow-hidden rounded-md border border-line bg-white">
        <Image
          src={`${MAP}/${vb.bestand}`}
          alt={vb.alt}
          width={vb.b}
          height={vb.h}
          loading="lazy"
          sizes={klein ? "(min-width: 768px) 180px, 45vw" : "(min-width: 768px) 360px, 90vw"}
          className={`w-full object-cover ${klein ? "aspect-[4/3]" : vb.h > vb.b ? "aspect-[3/4]" : "aspect-[4/3]"}`}
        />
      </a>
      <figcaption className="mt-1.5 text-sm text-ink-soft">{vb.bijschrift}</figcaption>
    </figure>
  );
}

function StapKaart({ stap, nummer }: { stap: Stap; nummer?: number }) {
  return (
    <li id={stap.id} className="scroll-mt-6 rounded-lg border border-line bg-white p-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {nummer !== undefined && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-plate font-bold text-ink">{nummer}</span>
        )}
        <h3 className="font-display text-xl font-bold">{stap.titel}</h3>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${stap.verplicht ? "bg-ink text-white" : "bg-mist text-ink-soft"}`}
        >
          {stap.verplicht ? "Verplicht" : "Aanbevolen"}
        </span>
      </div>
      <p className="mt-3 text-ink/85">{stap.uitleg}</p>
      {stap.tips.length > 0 && (
        <ul className="mt-3 space-y-1.5 text-ink/85">
          {stap.tips.map((t) => (
            <li key={t} className="flex gap-2">
              <span aria-hidden="true" className="font-bold text-ok">✓</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      )}
      {stap.voorbeelden.length > 0 && (
        <details className="group mt-4">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-md border-2 border-ink px-4 py-2 font-semibold hover:bg-mist [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Bekijk voorbeeld{stap.voorbeelden.length > 1 ? "en" : ""}</span>
            <span className="hidden group-open:inline">Verberg voorbeeld{stap.voorbeelden.length > 1 ? "en" : ""}</span>
            <span aria-hidden="true" className="transition-transform group-open:rotate-180">▾</span>
          </summary>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {stap.voorbeelden.map((vb) => (
              <Foto key={vb.bestand} vb={vb} />
            ))}
          </div>
          <p className="mt-2 text-sm text-ink-soft">Klik op een foto om hem groot te bekijken.</p>
        </details>
      )}
    </li>
  );
}

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Foto's maken voor een uitgebreid waarderapport van uw auto",
    description: metadata.description,
    tool: [{ "@type": "HowToTool", name: "Smartphone met camera" }],
    step: [...VERPLICHT, ...AANVULLEND].map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.titel,
      text: [s.uitleg, ...s.tips].join(" "),
      url: `https://autowaarderapport.nl${MAP}#${s.id}`,
      ...(s.voorbeelden[0] ? { image: `https://autowaarderapport.nl${MAP}/${s.voorbeelden[0].bestand}` } : {}),
    })),
  };

  return (
    <article className="mx-auto max-w-3xl px-5 pt-12">
      <p className="font-semibold text-eu">Goed voorbereiden</p>
      <h1 className="mt-1 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-tight tracking-tight">
        Foto&apos;s maken voor uw uitgebreid waarderapport
      </h1>
      {!UITGEBREID_TE_KOOP && (
        <p className="mt-6 rounded-lg border-2 border-ink bg-white p-5">
          Het uitgebreid waarderapport is tijdelijk niet aan te vragen. Heeft u al een aanvraag lopen, dan kunt u de instructie hieronder gewoon
          gebruiken. Heeft u nu een ondertekend rapport nodig? Kies dan een{" "}
          <Link href="/taxatie/fysiek" className="underline underline-offset-4">taxatie op locatie</Link>.
        </p>
      )}
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/85">
        <p>
          Bij het {UITGEBREID_TE_KOOP ? <Link href="/uitgebreid-waarderapport" className="underline underline-offset-4">uitgebreid waarderapport</Link> : "uitgebreid waarderapport"} beoordeelt
          een ervaren autowaardespecialist uw auto aan de hand van uw foto&apos;s. Hoe beter de foto&apos;s, hoe nauwkeuriger de waarde en hoe minder vragen
          achteraf. Heeft u een rapport nodig voor uw verzekeraar of de Belastingdienst, kies dan een taxatie op locatie.
        </p>
        <p>
          Op deze pagina ziet u per foto wat de autowaardespecialist nodig heeft, met voorbeelden van echte auto&apos;s. Maak de foto&apos;s het liefst vooraf,
          dan uploadt u ze na uw aanvraag in één keer. Reken op ongeveer twintig minuten.
        </p>
      </div>

      <nav aria-label="Inhoud" className="mt-8 rounded-lg bg-white p-5 shadow-[inset_0_0_0_1px_var(--color-line)]">
        <p className="font-semibold">In het kort: deze foto&apos;s heeft u nodig</p>
        <ol className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
          {VERPLICHT.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="underline-offset-4 hover:underline">
                {i + 1}. {s.titel}
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-ink-soft">
          Aanbevolen:{" "}
          {AANVULLEND.map((s, i) => (
            <span key={s.id}>
              {i > 0 && ", "}
              <a href={`#${s.id}`} className="underline underline-offset-4">{s.titel.split(":")[0].toLowerCase()}</a>
            </span>
          ))}
          .
        </p>
      </nav>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Voordat u begint</h2>
        <ul className="mt-4 space-y-3">
          {VOORBEREIDING.map(([kop, tekst]) => (
            <li key={kop} className="flex gap-3">
              <span aria-hidden="true" className="mt-0.5 font-bold text-ok">✓</span>
              <span>
                <strong>{kop}:</strong> {tekst}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Stap 1: de auto rondom, vanaf vier hoeken</h2>
        <p className="mt-3 text-ink/85">
          Begin met vier foto&apos;s schuin op de hoeken. Daarop ziet de autowaardespecialist de algemene staat, de lak, de panelen en of de auto recht staat.
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {HOEKEN.map((s) => (
            <Foto key={s.id} vb={s.voorbeelden[0]} klein href={`#${s.id}`} />
          ))}
        </div>
        <ol className="mt-6 space-y-4">
          {HOEKEN.map((s, i) => (
            <StapKaart key={s.id} stap={s} nummer={i + 1} />
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Stap 2: teller, interieur, motor en identiteit</h2>
        <p className="mt-3 text-ink/85">Daarna de binnenkant en de onderdelen waarmee de autowaardespecialist de auto identificeert en de kilometerstand controleert.</p>
        <ol className="mt-6 space-y-4">
          {INTERIEUR_EN_TECHNIEK.map((s, i) => (
            <StapKaart key={s.id} stap={s} nummer={HOEKEN.length + i + 1} />
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Stap 3: aanvullende foto&apos;s en papieren</h2>
        <p className="mt-3 text-ink/85">
          Niet verplicht, maar ze maken de onderbouwing sterker. Vooral bij een oudere auto, een auto met historie of als u het rapport gebruikt voor uw
          verzekeraar of de Belastingdienst.
        </p>
        <ul className="mt-6 space-y-4">
          {AANVULLEND.map((s) => (
            <StapKaart key={s.id} stap={s} />
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Veelgemaakte fouten</h2>
        <ul className="mt-4 space-y-3">
          {FOUTEN.map(([kop, tekst]) => (
            <li key={kop} className="flex gap-3">
              <span aria-hidden="true" className="mt-0.5 font-bold text-alert">✗</span>
              <span>
                <strong>{kop}:</strong> {tekst}
              </span>
            </li>
          ))}
        </ul>
        <details className="group mt-4">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-md border-2 border-ink px-4 py-2 font-semibold hover:bg-mist [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Bekijk een voorbeeld van een mislukte foto</span>
            <span className="hidden group-open:inline">Verberg voorbeeld</span>
            <span aria-hidden="true" className="transition-transform group-open:rotate-180">▾</span>
          </summary>
          <div className="mt-4 max-w-xs">
            <Foto vb={staand("fout-onscherpe-detailfoto.webp", "Onscherpe en te donkere foto van een bandenprofiel", "Zo niet: te donker en bewogen")} />
          </div>
        </details>
      </section>

      {UITGEBREID_TE_KOOP && (
      <section className="mt-12 rounded-lg bg-ink p-6 text-white">
        <h2 className="font-display text-2xl font-bold">Alles klaar? Vraag uw rapport aan</h2>
        <p className="mt-3 text-white/85">
          Vul uw kenteken in en kies het uitgebreid waarderapport. Na uw aanvraag beantwoordt u een paar vragen over de staat van de auto en uploadt u
          de foto&apos;s. Bij elke stap ziet u wat er nodig is. Een ervaren autowaardespecialist beoordeelt uw auto.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/#kenteken"
            className="inline-block rounded-md bg-plate px-6 py-3 text-lg font-semibold text-ink hover:bg-plate-deep"
          >
            Vul uw kenteken in
          </Link>
          <Link href="/uitgebreid-waarderapport" className="inline-block rounded-md border-2 border-white px-6 py-3 text-lg font-semibold hover:bg-white/10">
            Meer over het uitgebreid waarderapport
          </Link>
        </div>
      </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}
