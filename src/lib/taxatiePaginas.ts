// Situatie- en provinciepagina's voor autowaarderapport.nl
// Elke pagina: slug, meta, excerpt, h1, hero-afbeelding (Unsplash, gratis licentie), HTML-body (begint met H2) en FAQ (voor FAQPage JSON-LD).
// Afbeeldingen worden direct van images.unsplash.com geladen; bij gebruik van next/image moet images.unsplash.com in remotePatterns staan.

export type TaxatiePagina = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  h1: string;
  intro: string;
  image: { src: string; alt: string; credit: string; creditUrl: string };
  html: string;
  faq: { q: string; a: string }[];
};

import { btwLabelHtml, EX_BTW, OP_LOCATIE_VANAF_EX, prijsHtml, prijsTekst, TARIEFLIJST, UITGEBREID_SPOED_EX } from "@/lib/tarieven";
import { bijUitgebreid } from "@/lib/aanbod";

/** Bedragen in de artikeltekst: schakelen mee met de btw-keuze onderaan de pagina. */
const H = {
  basis: prijsHtml(EX_BTW.basis),
  uitgebreid: prijsHtml(EX_BTW.online),
  spoed: prijsHtml(UITGEBREID_SPOED_EX),
  locatieVanaf: prijsHtml(OP_LOCATIE_VANAF_EX, { vanaf: true }),
  wev: prijsHtml(EX_BTW.youngtimerWev),
};

/** Bedragen in vaste tekst (intro, FAQ en FAQ-schema): beide bedragen. */
const T = {
  basis: prijsTekst(EX_BTW.basis),
  uitgebreid: prijsTekst(EX_BTW.online),
  spoed: prijsTekst(UITGEBREID_SPOED_EX),
  locatieVanaf: prijsTekst(OP_LOCATIE_VANAF_EX, { vanaf: true }),
};
const hoofdletter = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=70`;

const WA =
  "https://wa.me/31614991488?text=Hallo%2C%20ik%20heb%20een%20vraag%20over%20een%20taxatie.";

const tabel = (rijen: string) =>
  `<table style="margin:1.5rem auto;max-width:720px;width:100%;border-collapse:collapse">${rijen}</table>`;


const TH = `style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd"`;
/** Tarieven voor een taxatie op locatie per soort voertuig, uit src/lib/tarieven.ts. */
const tarieftabel = () =>
  tabel(
    `<tr><th ${TH}>Voertuig</th><th ${TH}>Prijs ${btwLabelHtml}</th></tr>` +
      TARIEFLIJST.map(
        (t) =>
          `<tr><td style="padding:.5rem">${t.soort}</td><td style="padding:.5rem">${t.ex === null ? "Op aanvraag" : prijsHtml(t.ex, { label: false })}</td></tr>`,
      ).join(""),
  );

export const taxatiePaginas: TaxatiePagina[] = [
  // 1. OLDTIMER
  {
    slug: "/taxatie/oldtimer",
    metaTitle: "Oldtimer taxatie voor verzekering en verkoop | AutoWaardeRapport",
    metaDescription:
      "Oldtimer laten taxeren door een beëdigd taxateur. Taxatie op locatie vanaf €180 excl. btw, met een ondertekend rapport voor uw verzekering. Zo werkt het en dit kost het.",
    excerpt:
      "Een oldtimer heeft geen dagwaarde in de gewone zin. Met een taxatierapport legt u de waarde vast, zodat u bij diefstal of total loss weet waar u aan toe bent.",
    h1: "Oldtimer taxatie",
    intro:
      "Laat de waarde van uw klassieker vastleggen door een beëdigd taxateur van Motorvoertuigentaxaties Nederland. Voor uw verzekering, bij verkoop of voor uw eigen administratie.",
    image: {
      src: img("1523828446771-151afb8374f1"),
      alt: "Groene klassieke Mercedes-Benz coupé",
      credit: "Clem Onojeghuo",
      creditUrl: "https://unsplash.com/photos/green-mercedes-benz-coupe-bR4lTpjKW2o",
    },
    html: `
<h2>Waarom een oldtimer taxeren?</h2>
<p>Bij een gewone auto bepaalt de verzekeraar na diefstal of total loss de dagwaarde aan de hand van vergelijkbare auto's. Bij een oldtimer werkt dat slecht. De staat, de historie en de originaliteit maken het verschil, en die ziet een standaard waardetabel niet. Met een taxatierapport legt u de waarde vooraf vast.</p>
<ul class="checklist">
  <li><strong>Verzekering:</strong> voor een cascodekking vragen oldtimerverzekeraars vrijwel altijd een taxatierapport. Met een geldig rapport krijgt u bij diefstal of total loss de getaxeerde waarde uitgekeerd, en niet de lagere dagwaarde.</li>
  <li><strong>Verkoop of aankoop:</strong> een onafhankelijke waarde geeft houvast in de onderhandeling, voor koper en verkoper.</li>
  <li><strong>Erfenis of scheiding:</strong> een onderbouwde waarde voorkomt discussie over de verdeling.</li>
  <li><strong>Restauratie:</strong> na een restauratie is de auto vaak meer waard. Laat dat vastleggen, anders bent u onderverzekerd.</li>
</ul>

<h2>Hoe gaat een oldtimer taxatie in zijn werk?</h2>
<p>Voor een oldtimer adviseren wij de <a href="/taxatie/fysiek">taxatie op locatie</a>. De taxateur komt bij u langs, bekijkt de auto van binnen en van buiten, controleert de identiteit (chassisnummer, motornummer, kenteken) en maakt een fotoreportage. Daarna vergelijkt hij de auto met recente verkopen en veilingresultaten en legt de waarde vast in een ondertekend rapport.</p>
<ul class="checklist">
  <li><strong>Carrosserie en lak:</strong> roestvorming, plaatwerk, spleten, overspuitingen.</li>
  <li><strong>Interieur:</strong> bekleding, dashboard, originaliteit van onderdelen.</li>
  <li><strong>Techniek:</strong> motor, onderstel en de algemene technische staat.</li>
  <li><strong>Historie:</strong> onderhoudsboekjes, facturen, restauratiedocumentatie en eerdere taxaties.</li>
</ul>
<p>Legt u de documentatie vooraf klaar. Een goed gedocumenteerde historie kan de waarde aantoonbaar onderbouwen.</p>

<h2>Wat verzekeraars van het rapport vragen</h2>
<p>Bij oldtimers wordt vaak verwezen naar artikel 7:960 van het Burgerlijk Wetboek. Wordt de waarde vooraf vastgesteld en op de polis vermeld, dan is die waarde het uitgangspunt bij schade. Let daarbij op de volgende punten:</p>
<ul class="checklist">
  <li><strong>Geldigheid:</strong> veel verzekeraars accepteren een rapport tot maximaal 3 jaar oud. Daarna valt u vaak terug op de dagwaarde.</li>
  <li><strong>Op naam:</strong> het rapport moet meestal op naam van de verzekeringnemer staan.</li>
  <li><strong>Erkenning van de taxateur:</strong> verzekeraars stellen eisen aan de taxateur. Kijk in uw polisvoorwaarden welke erkenning wordt gevraagd en vraag ons vooraf of ons rapport daaraan voldoet.</li>
</ul>
<p>Meer over verzekeren leest u op de pagina <a href="/taxatie/verzekering">taxatie voor de verzekering</a>.</p>

<h2>Wat kost een oldtimer taxatie?</h2>
${tabel(`
<tr><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Rapport</th><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Prijs</th><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Geschikt voor oldtimers</th></tr>
<tr><td style="padding:.5rem">Gratis autorapport</td><td style="padding:.5rem">Gratis</td><td style="padding:.5rem">Alleen als eerste indicatie</td></tr>
${bijUitgebreid(`<tr><td style="padding:.5rem">Uitgebreid waarderapport</td><td style="padding:.5rem">${H.uitgebreid} (${H.spoed} met spoed)</td><td style="padding:.5rem">Voor veelvoorkomende klassiekers in normale staat</td></tr>`, "")}
<tr><td style="padding:.5rem">Taxatie op locatie</td><td style="padding:.5rem">${H.locatieVanaf}</td><td style="padding:.5rem">Aanbevolen voor verzekering en bijzondere auto's</td></tr>`)}
<p>Alle prijzen en het verschil tussen de rapporten vindt u op de pagina <a href="/taxatie/kosten">wat kost een autotaxatie</a>. Wilt u eerst weten wat uw model ongeveer waard is? Bekijk de <a href="/dagwaarde">dagwaarde per model</a>.</p>

<h2>Taxatie aanvragen</h2>
<p>Vul uw kenteken in om te starten, of stel eerst uw vraag via <a href="${WA}">WhatsApp</a>. Een taxateur neemt contact met u op om een afspraak te maken.</p>
<p><a class="button" href="/#kenteken">Vul uw kenteken in</a></p>
`,
    faq: [
      { q: "Vanaf welke leeftijd is een auto een oldtimer?", a: "Daar is geen vaste grens voor. Verzekeraars hanteren hun eigen minimumleeftijd, vaak 25 jaar of ouder voor een benzineauto. Kijk in de voorwaarden van uw verzekeraar." },
      { q: "Hoe lang is een taxatierapport voor een oldtimer geldig?", a: "Bij veel oldtimerverzekeraars maximaal 3 jaar. Daarna keert de verzekeraar bij schade meestal de dagwaarde uit. Laat de auto daarom op tijd opnieuw taxeren." },
      { q: "Is een online rapport genoeg voor mijn oldtimer?", a: "Voor een eerste indicatie wel. Voor een cascoverzekering of een bijzondere auto adviseren wij een taxatie op locatie, omdat de taxateur dan de staat en de originaliteit zelf beoordeelt." },
    ],
  },

  // 2. VERZEKERING
  {
    slug: "/taxatie/verzekering",
    metaTitle: "Auto laten taxeren voor de verzekering | AutoWaardeRapport",
    metaDescription:
      `Uw auto laten taxeren voor de verzekering? Lees wanneer een taxatierapport nodig is, hoe lang het geldig is en welk rapport u nodig heeft. Vanaf €${bijUitgebreid(EX_BTW.online, OP_LOCATIE_VANAF_EX)} excl. btw.`,
    excerpt:
      "Met een taxatierapport legt u de waarde van uw auto vooraf vast. Zo voorkomt u discussie over de dagwaarde als het misgaat.",
    h1: "Auto laten taxeren voor de verzekering",
    intro:
      "Een taxatierapport legt vooraf vast wat uw auto waard is. Dat voorkomt bij diefstal of total loss een discussie over de dagwaarde.",
    image: {
      src: img("1750558222639-3573a142508d"),
      alt: "Autosleutel naast een notitieboek",
      credit: "Prince Prajapati",
      creditUrl: "https://unsplash.com/photos/a-car-key-lies-next-to-a-notebook-EYS24QX2ERY",
    },
    html: `
<h2>Wanneer heeft u een taxatierapport nodig voor de verzekering?</h2>
<p>Bij de meeste gewone auto's bepaalt de verzekeraar na diefstal of total loss zelf de dagwaarde. Een taxatierapport is dan niet verplicht. In een aantal situaties is het wel nodig, of in elk geval verstandig:</p>
<ul class="checklist">
  <li><strong>Oldtimer of klassieker:</strong> voor een cascodekking vragen verzekeraars bijna altijd een taxatierapport. Zie <a href="/taxatie/oldtimer">oldtimer taxatie</a>.</li>
  <li><strong>Youngtimer of liefhebbersauto:</strong> de marktwaarde kan flink afwijken van wat een standaardtabel aangeeft.</li>
  <li><strong>Aangepaste of zeldzame auto:</strong> ombouw, ombouwset, tuning of een beperkte oplage zit niet in de gangbare waardelijsten.</li>
  <li><strong>Import of geen Nederlandse waardegegevens:</strong> zonder vergelijkingsmateriaal is een onderbouwde waarde moeilijk te geven.</li>
</ul>

<h2>Wat levert een taxatierapport u op?</h2>
<p>Staat de getaxeerde waarde op uw polis, dan is die waarde het uitgangspunt bij schade. Dat is vastgelegd in artikel 7:960 van het Burgerlijk Wetboek. Zonder geldig rapport keert de verzekeraar bij total loss meestal de dagwaarde uit, min de waarde van de restanten. Voor auto's die meer waard zijn dan een tabel aangeeft, kan dat een groot verschil maken.</p>

<h2>Waar verzekeraars op letten</h2>
<ul class="checklist">
  <li><strong>Leeftijd van het rapport:</strong> vaak maximaal 3 jaar. Sommige verzekeraars hanteren een kortere termijn.</li>
  <li><strong>Op naam:</strong> het rapport staat op naam van de verzekeringnemer.</li>
  <li><strong>Ondertekend door een taxateur:</strong> een indicatie of online schatting is niet genoeg.</li>
  <li><strong>Erkenning:</strong> sommige verzekeraars eisen een specifieke erkenning van de taxateur. Controleer dit in uw voorwaarden en vraag ons vooraf of ons rapport voldoet.</li>
</ul>

<h2>Welk rapport kiest u?</h2>
${tabel(`
<tr><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Situatie</th><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Advies</th><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Prijs</th></tr>
${bijUitgebreid(`<tr><td style="padding:.5rem">Gangbare auto, waarde vastleggen</td><td style="padding:.5rem"><a href="/uitgebreid-waarderapport">Uitgebreid waarderapport</a></td><td style="padding:.5rem">${H.uitgebreid} (${H.spoed} met spoed)</td></tr>`, "")}
<tr><td style="padding:.5rem">${bijUitgebreid("Oldtimer, zeldzame of aangepaste auto", "Waarde vastleggen, ook voor een oldtimer of aangepaste auto")}</td><td style="padding:.5rem"><a href="/taxatie/fysiek">Taxatie op locatie</a></td><td style="padding:.5rem">${H.locatieVanaf}</td></tr>
<tr><td style="padding:.5rem">Eerst een indicatie</td><td style="padding:.5rem"><a href="/dagwaarde-rapport">Gratis autorapport</a></td><td style="padding:.5rem">Gratis</td></tr>`)}
${bijUitgebreid(`<p>Bij het uitgebreid waarderapport maakt u zelf foto's volgens een duidelijke instructie. Een beëdigd taxateur beoordeelt ze, past de waarde zo nodig aan en ondertekent het rapport. Het rapport ontvangt u binnen 3 werkdagen, of met spoed de volgende werkdag.</p>`, `<p>Bij een taxatie op locatie bekijkt een beëdigd taxateur uw auto zelf en ondertekent hij het rapport.</p>`)}

<h2>Taxatie aanvragen</h2>
<p>Start met uw kenteken of stel eerst uw vraag via <a href="${WA}">WhatsApp</a>.</p>
<p><a class="button" href="/#kenteken">Vul uw kenteken in</a></p>
`,
    faq: [
      { q: "Is een taxatierapport verplicht voor mijn autoverzekering?", a: "Voor de meeste gewone auto's niet. Voor oldtimers met cascodekking vragen verzekeraars het vrijwel altijd. Ook bij zeldzame, aangepaste of geïmporteerde auto's is het verstandig." },
      { q: "Hoe lang is een taxatierapport geldig voor de verzekering?", a: "Veel verzekeraars accepteren een rapport tot maximaal 3 jaar oud. Kijk in uw polisvoorwaarden, want sommige hanteren een kortere termijn." },
      { q: "Wat gebeurt er als mijn taxatierapport verlopen is?", a: "Dan keert de verzekeraar bij diefstal of total loss meestal de dagwaarde uit in plaats van de getaxeerde waarde. Laat de auto op tijd opnieuw taxeren." },
    ],
  },

  // 3. SCHADE / TOTAL LOSS
  {
    slug: "/taxatie/schade",
    metaTitle: "Auto taxatie na schade of total loss | AutoWaardeRapport",
    metaDescription:
      "Auto total loss en twijfelt u aan de dagwaarde van de verzekeraar? Laat met een onafhankelijk waarderapport vastleggen wat uw auto vóór de schade waard was.",
    excerpt:
      "Bij total loss draait alles om de dagwaarde vlak voor de schade. Een onafhankelijk waarderapport geeft u onderbouwing als u het niet eens bent met de uitkering.",
    h1: "Taxatie na schade of total loss",
    intro:
      "Is uw auto total loss verklaard en vindt u de uitkering te laag? Een onafhankelijk waarderapport laat zien wat uw auto vlak vóór de schade waard was.",
    image: {
      src: img("1654027197679-84c14708d5de"),
      alt: "Groene auto met een gedeukte voorbumper",
      credit: "Nick Pyl",
      creditUrl: "https://unsplash.com/photos/a-green-car-with-a-dented-front-bumper-15gEIt-TsmY",
    },
    html: `
<h2>Hoe bepaalt de verzekeraar de uitkering bij total loss?</h2>
<p>Een auto is economisch total loss als de reparatiekosten hoger zijn dan het verschil tussen de dagwaarde en de restwaarde. Is herstel technisch niet meer mogelijk, dan heet dat technisch total loss. In beide gevallen is de dagwaarde vlak vóór de schade het uitgangspunt voor de uitkering, min de waarde van de restanten.</p>
<p>De dagwaarde wordt meestal vastgesteld door een schade-expert van de verzekeraar. Hoe hoger die dagwaarde, hoe hoger uw uitkering. En hoe lager de dagwaarde, hoe sneller de auto total loss wordt verklaard.</p>

<h2>Wanneer is een eigen waarderapport zinvol?</h2>
<ul class="checklist">
  <li><strong>De dagwaarde lijkt te laag:</strong> vergelijkbare auto's staan voor meer te koop dan de verzekeraar aanhoudt.</li>
  <li><strong>Uw auto is bijzonder:</strong> lage kilometerstand, zeldzame uitvoering, veel opties of recent groot onderhoud.</li>
  <li><strong>Liefhebbersauto of youngtimer:</strong> standaard waardelijsten onderschatten deze auto's vaak.</li>
  <li><strong>Schade door een ander:</strong> u wilt onderbouwen wat u van de tegenpartij vordert.</li>
</ul>

<h2>Wat ons rapport wel en niet doet</h2>
<p>Ons waarderapport legt vast wat uw auto vóór de schade waard was, op basis van vergelijkbare auto's in Nederland, Duitsland en België en van veilingresultaten. Daarmee heeft u onderbouwing voor het gesprek met de verzekeraar of de tegenpartij.</p>
<p>Wij berekenen geen herstelkosten en treden niet op als schade-expert of belangenbehartiger. Wilt u de schadevaststelling zelf laten herbeoordelen, dan schakelt u daarvoor een contra-expert in. Ons rapport kan daarbij als onderbouwing van de waarde dienen.</p>

<h2>Welk rapport kiest u?</h2>
${tabel(`
<tr><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Rapport</th><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Wanneer</th><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Prijs</th></tr>
<tr><td style="padding:.5rem"><a href="/waarderapport">Online waarderapport</a></td><td style="padding:.5rem">Snel zien of de dagwaarde van de verzekeraar klopt</td><td style="padding:.5rem">${H.basis}</td></tr>
${bijUitgebreid(`<tr><td style="padding:.5rem"><a href="/uitgebreid-waarderapport">Uitgebreid waarderapport</a></td><td style="padding:.5rem">Ondertekende onderbouwing voor de verzekeraar</td><td style="padding:.5rem">${H.uitgebreid} (${H.spoed} met spoed)</td></tr>`, "")}
<tr><td style="padding:.5rem"><a href="/taxatie/fysiek">Taxatie op locatie</a></td><td style="padding:.5rem">Bijzondere auto, taxateur beoordeelt ter plekke</td><td style="padding:.5rem">${H.locatieVanaf}</td></tr>`)}
<p>Heeft u nog foto's van de auto van vóór de schade? Lever die aan. Die helpen om de staat vóór het ongeval te onderbouwen.</p>

<h2>Voorkom discussie: laat de waarde vooraf vastleggen</h2>
<p>Bij een bijzondere auto is het verstandig de waarde vast te leggen vóórdat er iets gebeurt. Met een taxatierapport op de polis is de getaxeerde waarde het uitgangspunt bij schade. Lees meer op <a href="/taxatie/verzekering">taxatie voor de verzekering</a>.</p>
<p><a class="button" href="/#kenteken">Vul uw kenteken in</a></p>
`,
    faq: [
      { q: "Wat is het verschil tussen economisch en technisch total loss?", a: "Economisch total loss: de reparatie kost meer dan de dagwaarde min de restwaarde. Technisch total loss: herstel is niet meer mogelijk. In beide gevallen is de dagwaarde vóór de schade de basis voor de uitkering." },
      { q: "Kan ik de dagwaarde van de verzekeraar betwisten?", a: "Ja. Bespreek het eerst met de verzekeraar en onderbouw uw standpunt met vergelijkbare auto's of een waarderapport. Komt u er niet uit, dan kunt u een contra-expert inschakelen." },
      { q: "Berekent u ook de herstelkosten?", a: "Nee. Wij stellen de waarde van de auto vast. Voor het vaststellen van herstelkosten schakelt u een schade-expert in." },
    ],
  },

  // 4. BPM / IMPORT
  {
    slug: "/taxatie/bpm-import",
    metaTitle: "Taxatierapport BPM bij import | AutoWaardeRapport",
    metaDescription:
      "Een importauto met schade of zonder koerslijst? Dan kunt u de BPM afschrijven met een taxatierapport. Lees de eisen van de Belastingdienst en de extra controles.",
    excerpt:
      "Bij import van een gebruikte auto betaalt u minder BPM naarmate de auto meer is afgeschreven. Een taxatierapport mag alleen in specifieke gevallen, en de Belastingdienst controleert dat sinds juli 2026 strenger.",
    h1: "Taxatierapport voor BPM bij import",
    intro:
      "Importeert u een gebruikte auto met meer dan normale schade, of staat het model niet in een koerslijst? Dan kunt u de BPM-afschrijving onderbouwen met een taxatierapport.",
    image: {
      src: img("1761917904658-2a9ecb84a169"),
      alt: "Autotransporter met auto's op de snelweg",
      credit: "Cooper White",
      creditUrl: "https://unsplash.com/photos/car-carrier-truck-transporting-vehicles-on-a-road-q36Yp9RpHa0",
    },
    html: `
<h2>Hoe werkt BPM bij een geïmporteerde auto?</h2>
<p>Registreert u een gebruikte auto uit het buitenland in Nederland, dan betaalt u BPM. Omdat de auto niet nieuw is, krijgt u korting op de bruto BPM: de afschrijving. Die afschrijving kunt u op drie manieren onderbouwen:</p>
<ul class="checklist">
  <li><strong>Forfaitaire tabel:</strong> een vaste afschrijving op basis van de leeftijd van de auto.</li>
  <li><strong>Koerslijst:</strong> de waarde volgens een erkende koerslijst.</li>
  <li><strong>Taxatierapport:</strong> alleen voor auto's met meer dan normale gebruiksschade, of voor auto's die niet in een koerslijst voorkomen.</li>
</ul>

<h2>Eisen aan een taxatierapport voor de BPM</h2>
<p>De Belastingdienst stelt strenge eisen. Voldoet het rapport niet, dan wordt de aangifte niet in behandeling genomen en krijgt u geen kenteken. De belangrijkste voorwaarden:</p>
<ul class="checklist">
  <li><strong>Onafhankelijke, erkende taxateur:</strong> de taxateur mag niet verbonden zijn aan een bedrijf dat in gebruikte auto's handelt, en mag geen BPM-aangiften voor klanten opstellen.</li>
  <li><strong>Fysieke opname:</strong> de taxateur moet de auto zelf hebben onderzocht. Een rapport op basis van foto's volstaat niet.</li>
  <li><strong>Binnen 1 maand:</strong> de opname mag niet langer dan 1 maand vóór afronding van de RDW-keuring hebben plaatsgevonden.</li>
  <li><strong>Inkoopfactuur:</strong> voeg bij de aangifte de inkoopfactuur of een inkoopverklaring.</li>
  <li><strong>Auto beschikbaar houden:</strong> houd de auto tot 6 werkdagen na betaling van de BPM in dezelfde staat als bij de RDW-keuring.</li>
</ul>
<p>De volledige voorwaarden staan op de website van de Belastingdienst, onder BPM-afschrijving voor gebruikte motorrijtuigen.</p>

<h2>Extra controles sinds juli 2026</h2>
<p>Sinds juli 2026 controleert de Belastingdienst aangiften met een taxatierapport extra. U kunt worden gevraagd de auto te tonen, zodat wordt nagegaan of de schade in het rapport klopt. Ook wordt gecontroleerd of de taxatie binnen 1 maand vóór de RDW-keuring plaatsvond. Een zorgvuldig rapport is daarom belangrijker dan ooit.</p>

<h2>Kunnen wij uw BPM-taxatie verzorgen?</h2>
<p>Een BPM-taxatie is altijd een <a href="/taxatie/fysiek">taxatie op locatie</a>. Neem vóór de aankoop of de RDW-keuring contact met ons op via <a href="${WA}">WhatsApp</a> of <a href="mailto:info@autowaarderapport.nl">info@autowaarderapport.nl</a>. Wij laten u weten of wij de taxatie voor uw auto kunnen uitvoeren en binnen welke termijn.</p>
<p>Gaat het om een auto zonder bijzondere schade die gewoon in de koerslijst staat? Dan is een taxatierapport voor de BPM meestal niet de juiste route.</p>
`,
    faq: [
      { q: "Mag ik voor elke importauto een taxatierapport gebruiken voor de BPM?", a: "Nee. Een taxatierapport mag alleen bij meer dan normale gebruiksschade of als de auto niet in een koerslijst voorkomt. In andere gevallen gebruikt u de koerslijst of de forfaitaire tabel." },
      { q: "Hoe oud mag het taxatierapport voor de BPM zijn?", a: "De fysieke opname door de taxateur mag niet langer dan 1 maand vóór afronding van de RDW-keuring hebben plaatsgevonden." },
      { q: "Is een online waarderapport geldig voor de BPM?", a: "Nee. Voor de BPM moet een onafhankelijke, erkende taxateur de auto zelf hebben onderzocht." },
    ],
  },

  // 5. BELASTINGDIENST / YOUNGTIMER
  {
    slug: "/taxatie/belastingdienst",
    metaTitle: "WEV-taxatie youngtimer voor de Belastingdienst | AutoWaardeRapport",
    metaDescription:
      "Youngtimer van de zaak? De bijtelling gaat over de waarde in het economisch verkeer (WEV). Vraag een ondertekend WEV-rapport aan, " + bijUitgebreid(`vanaf €${EX_BTW.online}`, `voor €${EX_BTW.youngtimerWev}`) + " excl. btw.",
    excerpt:
      "Voor een youngtimer van de zaak berekent u de bijtelling over de waarde in het economisch verkeer. Die waarde onderbouwt u met een taxatierapport van een onafhankelijk taxateur.",
    h1: "Taxatie voor de Belastingdienst",
    intro:
      "Rijdt u een youngtimer van de zaak? Dan berekent u de bijtelling over de waarde in het economisch verkeer (WEV). Die waarde legt u vast met een ondertekend taxatierapport.",
    image: {
      src: img("1529534571712-fad9a49b5ee9"),
      alt: "Beige klassieke Mercedes-Benz sedan",
      credit: "Manu B",
      creditUrl: "https://unsplash.com/photos/beige-mercedes-benz-sedan-parked-near-mountain-TlkJdqH6mUQ",
    },
    html: `
<h2>Waarom de Belastingdienst een taxatie wil zien</h2>
<p>Voor een youngtimer geldt de bijtelling niet over de cataloguswaarde, maar over de waarde in het economisch verkeer: wat de auto op de markt waard is. Die waarde moet u kunnen onderbouwen. Daarvoor gebruikt u een taxatierapport van een onafhankelijk taxateur. Bij een controle laat u dat rapport zien.</p>
<p>In 2026 geldt de regeling voor auto's van 16 jaar en ouder, met 35% bijtelling over de WEV. Lees alles over de regels en de geplande wijzigingen op de pagina <a href="/youngtimerregeling">youngtimerregeling</a>.</p>

<h2>Wat verandert er vanaf 2027?</h2>
<p>De Eerste Kamer heeft het Belastingplan 2027 op 15 december 2026 aangenomen. De leeftijdsgrens gaat naar 17 jaar in 2027 en stijgt jaarlijks tot 20 jaar in 2030. In 2028 tot en met 2030 is de bijtelling 45% van de WEV, vanaf 2031 36%. Meer op de pagina <a href="/youngtimerregeling">youngtimerregeling</a>.</p>

<h2>Andere fiscale situaties</h2>
<ul class="checklist">
  <li><strong><a href="/taxatie/auto-van-zaak-naar-prive">Auto naar privé</a> of naar de zaak:</strong> bij een overdracht tussen privé en onderneming moet de waarde zakelijk onderbouwd zijn.</li>
  <li><strong>Pseudo-eindheffing:</strong> voor een auto van de zaak ouder dan 25 jaar betaalt de werkgever 12% over de WEV in plaats van over de cataloguswaarde. Zie <a href="/pseudo-eindheffing">pseudo-eindheffing</a>.</li>
  <li><strong>Bijtelling algemeen:</strong> zie <a href="/bijtelling">bijtelling</a> en <a href="/greentimer">greentimer</a>.</li>
  <li><strong>BPM bij import:</strong> daarvoor gelden aparte, strengere eisen. Zie <a href="/taxatie/bpm-import">taxatierapport voor BPM</a>.</li>
</ul>

<h2>Welk rapport heeft u nodig?</h2>
${tabel(`
<tr><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Rapport</th><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Geschikt voor de Belastingdienst</th><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Prijs</th></tr>
<tr><td style="padding:.5rem"><a href="/dagwaarde-rapport">Gratis autorapport</a></td><td style="padding:.5rem">Nee, alleen indicatie</td><td style="padding:.5rem">Gratis</td></tr>
<tr><td style="padding:.5rem"><a href="/waarderapport">Online waarderapport</a></td><td style="padding:.5rem">Nee, alleen indicatie</td><td style="padding:.5rem">${H.basis}</td></tr>
${bijUitgebreid(`<tr><td style="padding:.5rem"><a href="/uitgebreid-waarderapport">Uitgebreid waarderapport</a></td><td style="padding:.5rem">Ja, ondertekend door een taxateur</td><td style="padding:.5rem">${H.uitgebreid} (${H.spoed} met spoed)</td></tr>`, "")}
<tr><td style="padding:.5rem"><a href="/taxatie/fysiek">WEV-taxatie op locatie</a></td><td style="padding:.5rem">Ja, ondertekend door een taxateur</td><td style="padding:.5rem">${H.wev}</td></tr>`)}
<p>Laat de taxatie uitvoeren rond het moment dat de auto op de zaak komt. Zo sluit de waarde aan bij de datum die voor de bijtelling telt.</p>
<p><a class="button" href="/#kenteken">Vraag een WEV-rapport aan</a></p>
`,
    faq: [
      { q: "Over welke waarde betaal ik bijtelling voor een youngtimer?", a: "Over de waarde in het economisch verkeer (WEV), niet over de cataloguswaarde. In 2026 is de bijtelling 35% van de WEV." },
      { q: "Accepteert de Belastingdienst een online waarderapport?", a: "Een indicatief online rapport is niet genoeg. " + bijUitgebreid("Gebruik het uitgebreid waarderapport of een taxatie op locatie, allebei ondertekend door een taxateur.", "Kies een taxatie op locatie, met een rapport dat is ondertekend door een taxateur.") },
      { q: "Wat is de leeftijdsgrens voor een youngtimer in 2027?", a: "17 jaar in 2027, oplopend naar 20 jaar in 2030. Dit is definitief sinds de Eerste Kamer op 15 december 2026 het Belastingplan 2027 aannam." },
    ],
  },

  // 6. OP LOCATIE (vervangt de huidige inhoud van /taxatie/fysiek)
  {
    slug: "/taxatie/fysiek",
    metaTitle: "Auto laten taxeren op locatie door een beëdigd taxateur | AutoWaardeRapport",
    metaDescription:
      "Een beëdigd taxateur komt bij u langs, door heel Nederland. Ondertekend rapport voor verzekeraar en Belastingdienst, vanaf €180 excl. btw. Plan uw taxatie op locatie.",
    excerpt:
      "Bij een taxatie op locatie bekijkt een beëdigd taxateur uw auto bij u thuis of op de zaak. Het rapport wordt geaccepteerd door verzekeraars en de Belastingdienst.",
    h1: "Taxatie op locatie",
    intro:
      `Een beëdigd taxateur van Motorvoertuigentaxaties Nederland komt bij u langs, bekijkt de auto en legt de waarde vast in een ondertekend rapport. Door heel Nederland, ${T.locatieVanaf}.`,
    image: {
      src: img("1788055649959-8d88e8cbc01f"),
      alt: "Man inspecteert de motor van een rode klassieke auto",
      credit: "nicola dowie",
      creditUrl: "https://unsplash.com/photos/man-inspecting-red-classic-car-engine-faLHEdgvvcI",
    },
    html: `
<h2>Wanneer kiest u voor een taxatie op locatie?</h2>
<ul class="checklist">
  <li><strong>Oldtimer of klassieker:</strong> voor een cascoverzekering wil de verzekeraar vaak dat een taxateur de auto zelf heeft gezien. Zie <a href="/taxatie/oldtimer">oldtimer taxatie</a>.</li>
  <li><strong>Bijzondere of aangepaste auto:</strong> zeldzame uitvoeringen, ombouw of veel opties die op foto's niet goed te beoordelen zijn.</li>
  <li><strong>BPM bij import:</strong> de Belastingdienst eist een fysieke opname. Zie <a href="/taxatie/bpm-import">taxatierapport voor BPM</a>.</li>
  <li><strong>Erfenis of scheiding:</strong> een rapport waarover geen discussie mogelijk is.</li>
  <li><strong>U wilt het niet zelf doen:</strong> geen foto's maken of vragenlijsten invullen, de taxateur regelt het.</li>
</ul>

<h2>Zo werkt het</h2>
<ul class="checklist">
  <li><strong>1. Aanvraag:</strong> u vult uw kenteken, postcode en een voorkeursdag in.</li>
  <li><strong>2. Afspraak:</strong> een beëdigd taxateur neemt contact met u op en bevestigt de afspraak.</li>
  <li><strong>3. Opname:</strong> de taxateur bekijkt de auto bij u thuis, op de zaak of in de stalling. Hij controleert de identiteit van de auto, beoordeelt carrosserie, interieur en techniek, en maakt een fotoreportage.</li>
  <li><strong>4. Rapport:</strong> de waarde wordt onderbouwd met vergelijkbare auto's en veilingresultaten. U ontvangt een ondertekend rapport.</li>
</ul>
<p>Legt u het kentekenbewijs, de onderhoudshistorie en eventuele facturen van restauratie of aanpassingen klaar. Dat maakt de onderbouwing sterker. Bekijk de complete <a href="/voorbereiding-taxatie">checklist voor uw taxatie</a>.</p>

<h2>Wat kost een taxatie op locatie?</h2>
<p>De prijs hangt af van het soort voertuig. Het rapport wordt geaccepteerd door verzekeraars en de Belastingdienst.</p>
${tarieftabel()}
<p>${bijUitgebreid(`Is uw auto een gangbaar model in normale staat? Dan is het <a href="/uitgebreid-waarderapport">uitgebreid waarderapport</a> van ${H.uitgebreid} vaak voldoende. `, "")}Alle opties naast elkaar ziet u op <a href="/taxatie/kosten">wat kost een autotaxatie</a>.</p>

<h2>Taxatie op locatie in uw provincie</h2>
<p>Wij taxeren door heel Nederland. Meer informatie per regio:</p>
<ul class="checklist">
  <li><strong><a href="/taxatie/op-locatie/zuid-holland">Zuid-Holland</a>:</strong> Rotterdam, Den Haag, Leiden, Dordrecht en omgeving.</li>
  <li><strong><a href="/taxatie/op-locatie/noord-brabant">Noord-Brabant</a>:</strong> Eindhoven, Tilburg, Breda, 's-Hertogenbosch en omgeving.</li>
  <li><strong><a href="/taxatie/op-locatie/gelderland">Gelderland</a>:</strong> Arnhem, Nijmegen, Apeldoorn, Ede en omgeving.</li>
  <li><strong><a href="/taxatie/op-locatie/limburg">Limburg</a>:</strong> Maastricht, Venlo, Heerlen, Roermond en omgeving.</li>
</ul>
<p><a class="button" href="/#kenteken">Vul uw kenteken in</a> of stel uw vraag via <a href="${WA}">WhatsApp</a>.</p>
`,
    faq: [
      { q: "Waar vindt de taxatie plaats?", a: "Op een plek die u uitkomt: bij u thuis, op de zaak of in de stalling. Wij taxeren door heel Nederland." },
      { q: "Hoe lang duurt een taxatie op locatie?", a: "Dat hangt af van de auto en de documentatie. Reken voor een gewone auto op een kortere opname dan voor een oldtimer met uitgebreide historie. De taxateur stemt dit met u af bij het maken van de afspraak." },
      { q: "Wordt het rapport geaccepteerd door mijn verzekeraar?", a: "Het rapport is ondertekend door een beëdigd taxateur en wordt geaccepteerd door verzekeraars en de Belastingdienst. Stelt uw verzekeraar eisen aan de erkenning van de taxateur, vraag ons dan vooraf of ons rapport daaraan voldoet." },
    ],
  },

  // 7. KOSTEN
  {
    slug: "/taxatie/kosten",
    metaTitle: "Wat kost een autotaxatie? Alle prijzen op een rij | AutoWaardeRapport",
    metaDescription:
      "Auto laten taxeren: van een gratis indicatie tot een taxatie op locatie vanaf €180 excl. btw. Bekijk wat elk rapport kost, wat u krijgt en wanneer u welk rapport nodig heeft.",
    excerpt:
      `Een autotaxatie kost bij ons van gratis tot ${T.locatieVanaf}. Welk rapport u nodig heeft, hangt af van het doel: een indicatie, de verzekering, de Belastingdienst of een bijzondere auto.`,
    h1: "Wat kost een autotaxatie?",
    intro:
      "Van een gratis indicatie tot een taxatie op locatie. Hieronder ziet u wat elk rapport kost, wat u krijgt en voor welk doel het geschikt is.",
    image: {
      src: img("1648201637025-1c77b9be3013"),
      alt: "Rekenmachine en pen op een vel papier",
      credit: "Aaron Lefler",
      creditUrl: "https://unsplash.com/photos/a-calculator-and-a-pen-sitting-on-top-of-a-piece-of-paper-Vs6ip7fsld8",
    },
    html: `
<h2>Prijzen van onze rapporten</h2>
${tabel(`
<tr><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Rapport</th><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Prijs</th><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Levertijd</th><th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">Voor verzekeraar en Belastingdienst</th></tr>
<tr><td style="padding:.5rem"><a href="/dagwaarde-rapport">Gratis autorapport</a></td><td style="padding:.5rem">Gratis</td><td style="padding:.5rem">Direct per e-mail</td><td style="padding:.5rem">Nee, indicatie</td></tr>
<tr><td style="padding:.5rem"><a href="/waarderapport">Online waarderapport</a></td><td style="padding:.5rem">${H.basis}</td><td style="padding:.5rem">Binnen 1 werkdag</td><td style="padding:.5rem">Nee, indicatie</td></tr>
${bijUitgebreid(`<tr><td style="padding:.5rem"><a href="/uitgebreid-waarderapport">Uitgebreid waarderapport</a></td><td style="padding:.5rem">${H.uitgebreid} (${H.spoed} met spoed)</td><td style="padding:.5rem">Binnen 3 werkdagen, met spoed de volgende werkdag</td><td style="padding:.5rem">Ja, ondertekend door een taxateur</td></tr>`, "")}
<tr><td style="padding:.5rem"><a href="/taxatie/fysiek">Taxatie op locatie</a></td><td style="padding:.5rem">${H.locatieVanaf}</td><td style="padding:.5rem">Op afspraak</td><td style="padding:.5rem">Ja, ondertekend door een taxateur</td></tr>`)}

<h2>Taxatie op locatie per soort voertuig</h2>
${tarieftabel()}
<p>Laat u meerdere voertuigen op hetzelfde adres taxeren? Vraag naar de mogelijkheden; u hoort de prijs vooraf.</p>

<h2>Welk rapport past bij uw situatie?</h2>
<ul class="checklist">
  <li><strong>U wilt weten wat uw auto ongeveer waard is:</strong> begin met het <a href="/dagwaarde-rapport">gratis autorapport</a>.</li>
  <li><strong>U verkoopt of ruilt in:</strong> het <a href="/waarderapport">online waarderapport</a> geeft u inruilprijs, verkoopprijs en handelswaarde.</li>
  <li><strong>Youngtimer van de zaak:</strong> u heeft een ondertekend rapport nodig. Zie <a href="/taxatie/belastingdienst">taxatie voor de Belastingdienst</a>.</li>
  <li><strong>Verzekering:</strong> ${bijUitgebreid("voor een gangbare auto het uitgebreid waarderapport, voor een oldtimer een taxatie op locatie", "een taxatie op locatie, met een ondertekend rapport")}. Zie <a href="/taxatie/verzekering">taxatie voor de verzekering</a>.</li>
  <li><strong>Total loss en twijfel over de dagwaarde:</strong> zie <a href="/taxatie/schade">taxatie na schade</a>.</li>
  <li><strong>BPM bij import:</strong> altijd een fysieke opname. Zie <a href="/taxatie/bpm-import">taxatierapport voor BPM</a>.</li>
</ul>

<h2>Waar hangt de prijs van een taxatie van af?</h2>
<p>Bij een online rapport ligt de prijs vast. Bij een taxatie op locatie hangt de prijs af van het soort auto en de hoeveelheid werk. Een oldtimer met uitgebreide historie vraagt meer onderzoek dan een gangbare youngtimer. U hoort de prijs vooraf, bij het maken van de afspraak.</p>

<h2>Waarom niet altijd de goedkoopste optie?</h2>
<p>Een indicatie is genoeg om een idee te krijgen. Maar wilt u de waarde gebruiken richting verzekeraar of Belastingdienst, dan moet een taxateur het rapport ondertekenen. Een te licht rapport kost u bij een controle of een schade uiteindelijk meer dan het prijsverschil.</p>
<p><a class="button" href="/#kenteken">Vul uw kenteken in</a></p>
`,
    faq: [
      { q: "Wat kost het om mijn auto te laten taxeren?", a: `Bij ons van gratis (indicatie) en ${T.basis} (online waarderapport) tot ${bijUitgebreid(`${T.uitgebreid} voor een ondertekend uitgebreid waarderapport en `, "")}${T.locatieVanaf} voor een taxatie op locatie.` },
      { q: "Is er een gratis autotaxatie?", a: "Het gratis autorapport geeft een prijsindicatie op basis van uw kenteken. Het is niet ondertekend en daarom niet geschikt voor verzekeraar of Belastingdienst." },
      { q: "Kan het sneller?", a: bijUitgebreid(`Het uitgebreid waarderapport kunt u met spoed aanvragen voor ${T.spoed}. U ontvangt het dan de volgende werkdag.`, "Ja. Kiest u voor de taxatie op locatie een van de eerstvolgende twee werkdagen, dan geldt een spoedtoeslag. U ziet de prijs per dag in de planner.") },
    ],
  },

  // 8. BEDRIJFSWAGENS EN WAGENPARK
  {
    slug: "/taxatie/bedrijfswagens",
    metaTitle: "Bestelauto, vrachtwagen of wagenpark laten taxeren | AutoWaardeRapport",
    metaDescription:
      "Taxatie van bedrijfswagens bij overname, lease of bedrijfsbeëindiging. Een beëdigd taxateur komt langs en ondertekent het rapport. Bekijk de tarieven.",
    excerpt:
      "Een onderbouwde waarde voor uw bestelauto, vrachtwagen of wagenpark, op locatie vastgesteld door een beëdigd taxateur.",
    h1: "Bedrijfswagen of wagenpark laten taxeren",
    intro:
      `Een beëdigd taxateur van Motorvoertuigentaxaties Nederland taxeert uw bestelauto, vrachtwagen of wagenpark op locatie en legt de waarde vast in een ondertekend rapport. Een bestelauto kost ${prijsTekst(EX_BTW.bestelauto)}, een vrachtwagen ${prijsTekst(EX_BTW.vrachtwagen)}.`,
    image: {
      src: img("1761917904658-2a9ecb84a169"),
      alt: "Autotransporter met auto's op de snelweg",
      credit: "Cooper White",
      creditUrl: "https://unsplash.com/photos/car-carrier-truck-transporting-vehicles-on-a-road-q36Yp9RpHa0",
    },
    html: `
<h2>Wanneer laat u een bedrijfswagen taxeren?</h2>
<ul class="checklist">
  <li><strong>Bedrijfsovername:</strong> koper en verkoper willen weten wat de voertuigen op de balans werkelijk waard zijn.</li>
  <li><strong>Lease of financiering:</strong> een leasemaatschappij of financier kan om een taxatierapport van een gebruikte bestelauto of vrachtwagen vragen.</li>
  <li><strong>Bedrijfsbeëindiging:</strong> u stopt en neemt een voertuig over naar privé, of verkoopt het. Lees meer over een <a href="/taxatie/auto-van-zaak-naar-prive">auto van de zaak naar privé</a>.</li>
  <li><strong>Inbreng of uittreding:</strong> een vennoot brengt voertuigen in of neemt ze mee.</li>
  <li><strong>Verzekering of schade:</strong> bij een bijzondere opbouw of inrichting zegt een standaardtabel weinig. Zie <a href="/taxatie/verzekering">taxatie voor de verzekering</a>.</li>
</ul>

<h2>Wie taxeert een vrachtwagen of bestelauto?</h2>
<p>De taxaties worden uitgevoerd door de beëdigde taxateurs van <a href="/taxateurs/mtn">Motorvoertuigentaxaties Nederland</a>. De taxateur komt naar uw bedrijf of stalling, door heel Nederland. Bij een bedrijfswagen telt meer mee dan leeftijd en kilometerstand:</p>
<ul class="checklist">
  <li><strong>Opbouw en inrichting:</strong> laadbak, koeling, laadklep, kraan of werkplaatsinrichting.</li>
  <li><strong>Gebruik en staat:</strong> kilometerstand, onderhoud, schade en slijtage van de laadruimte.</li>
  <li><strong>Emissieklasse:</strong> die bepaalt mede waar u met het voertuig mag rijden en hoe goed het verkoopt.</li>
  <li><strong>Markt:</strong> vergelijkbare voertuigen die te koop staan of zijn verkocht.</li>
</ul>

<h2>Wat kost de taxatie van een bedrijfswagen?</h2>
${tabel(`
<tr><th ${TH}>Voertuig</th><th ${TH}>Prijs ${btwLabelHtml}</th></tr>
<tr><td style="padding:.5rem">Bestelauto</td><td style="padding:.5rem">${prijsHtml(EX_BTW.bestelauto, { label: false })}</td></tr>
<tr><td style="padding:.5rem">Vrachtwagen</td><td style="padding:.5rem">${prijsHtml(EX_BTW.vrachtwagen, { label: false })}</td></tr>
<tr><td style="padding:.5rem">Personenauto</td><td style="padding:.5rem">${prijsHtml(EX_BTW.auto, { label: false })}</td></tr>`)}
<p>Laat u meer voertuigen op hetzelfde adres en dezelfde dag taxeren, dan krijgt u 10% korting op elk extra voertuig. Voor spoed en zaterdag geldt een toeslag. Alle tarieven staan op <a href="/taxatie/kosten">wat kost een autotaxatie</a>.</p>

<h2>Een wagenpark laten taxeren: zo bereidt u het voor</h2>
<ul class="checklist">
  <li><strong>Lijst met kentekens:</strong> zet per voertuig de kilometerstand en de standplaats erbij.</li>
  <li><strong>Doel van de taxatie:</strong> overname, financiering, verzekering of administratie. Dat bepaalt welke waarde de taxateur vaststelt.</li>
  <li><strong>Peildatum:</strong> spreek met uw adviseur af per welke datum de waarde moet gelden.</li>
  <li><strong>Documenten:</strong> onderhoudshistorie, facturen van opbouw en eventuele schaderapporten. Gebruik de <a href="/voorbereiding-taxatie">checklist voor uw taxatie</a>.</li>
</ul>
<p>Heeft u meer voertuigen of een bijzondere opbouw? Stuur de lijst via <a href="${WA}">WhatsApp</a> of <a href="mailto:info@autowaarderapport.nl">info@autowaarderapport.nl</a>. U hoort de prijs vooraf.</p>

<h2>Voor accountants en overnameadviseurs</h2>
<p>Begeleidt u een overname of bedrijfsbeëindiging? Via het <a href="/portaal">portaal voor professionals</a> nodigt u uw klant uit en volgt u de status. Uw klant regelt en betaalt de taxatie zelf.</p>
<p><a class="button" href="/#kenteken">Vul het kenteken in</a></p>
`,
    faq: [
      { q: "Mijn leasemaatschappij vraagt een taxatierapport voor een gebruikte vrachtwagen. Wie maakt dat?", a: `Een beëdigd taxateur van Motorvoertuigentaxaties Nederland taxeert de vrachtwagen op locatie en ondertekent het rapport. De prijs is ${prijsTekst(EX_BTW.vrachtwagen)}. Vraag uw leasemaatschappij vooraf welke eisen zij aan het rapport stelt.` },
      { q: "Welke taxateur stelt de waarde van een wagenpark vast bij een bedrijfsovername?", a: "De taxateurs van Motorvoertuigentaxaties Nederland taxeren meerdere voertuigen op één locatie. U ontvangt per voertuig een onderbouwde waarde. Op elk extra voertuig op hetzelfde adres en dezelfde dag krijgt u 10% korting." },
      { q: "Kan ik een bestelauto online laten taxeren?", a: "Voor een rapport van een bedrijfswagen adviseren wij een taxatie op locatie. De taxateur ziet dan ook de laadruimte, de opbouw en de inrichting." },
    ],
  },

  // 9. AUTO VAN DE ZAAK NAAR PRIVE
  {
    slug: "/taxatie/auto-van-zaak-naar-prive",
    metaTitle: "Auto van de zaak naar privé: taxatierapport | AutoWaardeRapport",
    metaDescription:
      "Neemt u uw auto van de zaak over? Lees waarom de marktwaarde telt, wie het taxatierapport opstelt en wat het kost. Start met uw kenteken.",
    excerpt:
      "Haalt u een auto uit de onderneming, dan telt wat hij op dat moment waard is. Met een ondertekend rapport legt u die waarde vast.",
    h1: "Auto van de zaak naar privé: de waarde vastleggen",
    intro:
      `Neemt u een auto van de zaak over naar privé, dan moet de waarde kloppen met de markt. Een beëdigd taxateur legt die vast in een ondertekend rapport. ${bijUitgebreid(`Online kan dat voor ${T.uitgebreid}, op locatie ${T.locatieVanaf}.`, `Dat gebeurt op locatie, ${T.locatieVanaf}.`)}`,
    image: {
      src: img("1750558222639-3573a142508d"),
      alt: "Autosleutel naast een notitieboek",
      credit: "Prince Prajapati",
      creditUrl: "https://unsplash.com/photos/a-car-key-lies-next-to-a-notebook-EYS24QX2ERY",
    },
    html: `
<h2>Waarom telt de marktwaarde bij een overname naar privé?</h2>
<p>De auto staat in de boeken voor de aanschafprijs min de afschrijving: de boekwaarde. Wat hij werkelijk opbrengt, is de marktwaarde. Het verschil tussen die twee is winst of verlies voor de onderneming. Is de auto in de boeken bijna afgeschreven maar op de markt nog veel waard, dan kan dat flink schelen.</p>
<p>Een bedrag uit het hoofd of een losse advertentie is lastig te onderbouwen als de Belastingdienst ernaar vraagt. Een taxatierapport laat zien hoe de waarde tot stand kwam en op welke datum.</p>

<h2>Eenmanszaak of bv: wat is het verschil?</h2>
${tabel(`
<tr><th ${TH}>Rechtsvorm</th><th ${TH}>Wat gebeurt er</th></tr>
<tr><td style="padding:.5rem;vertical-align:top">Eenmanszaak</td><td style="padding:.5rem">U haalt de auto uit de onderneming. Het verschil tussen boekwaarde en marktwaarde telt mee in de winst. Heeft u btw afgetrokken, dan rekent u mogelijk btw af.</td></tr>
<tr><td style="padding:.5rem;vertical-align:top">Bv of vof</td><td style="padding:.5rem">U koopt de auto van de onderneming. De onderneming verwerkt de opbrengst en draagt btw af over de verkoop. Het kenteken moet op uw naam worden gezet.</td></tr>`)}
<p>Bron: <a href="https://www.kvk.nl/stoppen-en-uitschrijven/wat-moet-ik-doen-met-de-auto-als-ik-mijn-bedrijf-uitschrijf/" target="_blank" rel="noopener">KVK, wat moet ik doen met de auto als ik mijn bedrijf uitschrijf</a>. Uw situatie kan afwijken. Laat uw boekhouder of accountant de fiscale verwerking bepalen.</p>

<h2>Wie kan het taxatierapport maken?</h2>
<p>Een onafhankelijk taxateur. De beëdigde taxateurs van <a href="/taxateurs/mtn">Motorvoertuigentaxaties Nederland</a> beoordelen de auto en ondertekenen het rapport.${bijUitgebreid(" U kiest uit twee mogelijkheden:", " Dat gaat zo:")}</p>
<ul class="checklist">
${bijUitgebreid(`  <li><strong><a href="/uitgebreid-waarderapport">Uitgebreid waarderapport</a>:</strong> ${H.uitgebreid}. U maakt zelf foto's, de taxateur beoordeelt en ondertekent. Geschikt voor een gangbare auto in normale staat.</li>`, "")}
  <li><strong><a href="/taxatie/fysiek">Taxatie op locatie</a>:</strong> ${H.locatieVanaf}. De taxateur komt langs. ${bijUitgebreid("Verstandig bij", "Ook voor")} een klassieker, een bijzondere auto of een <a href="/taxatie/bedrijfswagens">bestelauto of vrachtwagen</a>.</li>
</ul>
<p>Het gratis autorapport en het online waarderapport zijn indicaties. Ze zijn handig om te beslissen of u de auto wilt overnemen, maar niet ondertekend.</p>

<h2>Zo pakt u de overname aan</h2>
<ul class="checklist">
  <li><strong>1. Overleg:</strong> bespreek met uw boekhouder de datum van overname en de gevolgen voor winst en btw.</li>
  <li><strong>2. Taxatie:</strong> laat de waarde vaststellen rond de datum van overname. Noteer de kilometerstand.</li>
  <li><strong>3. Overdracht:</strong> leg de overname vast en zet het kenteken zo nodig over bij de RDW.</li>
  <li><strong>4. Administratie:</strong> bewaar het rapport bij de stukken van dat boekjaar.</li>
</ul>

<h2>Is de auto een youngtimer?</h2>
<p>De leeftijdsgrens van de <a href="/youngtimerregeling">youngtimerregeling</a> gaat vanaf 2027 stap voor stap omhoog. Voor sommige ondernemers is dat een reden om opnieuw te kijken of de auto op de zaak moet blijven. Wat de Belastingdienst van de waarde verwacht, leest u bij <a href="/taxatie/belastingdienst">WEV-taxatie voor de Belastingdienst</a>.</p>
<p><a class="button" href="/#kenteken">Vul uw kenteken in</a> of stel uw vraag via <a href="${WA}">WhatsApp</a>.</p>
`,
    faq: [
      { q: "Wie kan een taxatierapport maken voor de overname van mijn auto van de zaak?", a: `Een onafhankelijk taxateur. Bij AutoWaardeRapport beoordeelt en ondertekent een beëdigd taxateur van Motorvoertuigentaxaties Nederland het rapport. ${bijUitgebreid(`Online kost dat ${T.uitgebreid}, op locatie ${T.locatieVanaf}.`, `Dat kost ${T.locatieVanaf}.`)}` },
      { q: "Wie taxeert mijn auto als ik mijn bedrijf beëindig?", a: "Dat doet een beëdigd taxateur. Laat de auto taxeren rond de datum waarop u stopt en stem die datum af met uw boekhouder." },
      { q: "Mag ik de auto voor de boekwaarde overnemen?", a: "De boekwaarde is een administratief bedrag en kan afwijken van de marktwaarde. Overleg met uw boekhouder welke waarde u gebruikt en hoe het verschil wordt verwerkt." },
    ],
  },
];

// ---------------------------------------------------------------------------
// PROVINCIEPAGINA'S
// Let op: de blokken <!-- AANVULLEN --> zijn bedoeld voor echte gegevens
// (naam taxateur, praktijkvoorbeeld). Zonder die blokken zijn de pagina's te
// vergelijkbaar en levert lokale SEO weinig op.
// ---------------------------------------------------------------------------

type Provincie = {
  naam: string;
  slug: string;
  plaatsen: string;
  regioTekst: string;
  image: TaxatiePagina["image"];
};

const provincies: Provincie[] = [
  {
    naam: "Zuid-Holland",
    slug: "zuid-holland",
    plaatsen: "Rotterdam, Den Haag, Leiden, Dordrecht, Delft, Zoetermeer en Gouda",
    regioTekst: `<p>Zuid-Holland is de dichtstbevolkte provincie van Nederland en heeft veel klassiekers in stallingen en garageboxen, vaak met beperkte ruimte. Onze taxateur werkt daar waar de auto staat, ook in een parkeergarage of gedeelde stalling. Voor liefhebbers is de regio bekend door het Louwman Museum in Den Haag, met een van de grootste collecties historische auto's ter wereld.</p>
<p>Via de Rotterdamse haven komen bovendien veel auto's uit het buitenland binnen. Gaat het om een importauto met schade? Lees dan eerst de eisen op <a href="/taxatie/bpm-import">taxatierapport voor BPM</a>.</p>`,
    image: {
      src: img("1586776426509-4d19ce57f01c"),
      alt: "Brug over het water in de avond",
      credit: "Gerard Lakerveld",
      creditUrl: "https://unsplash.com/photos/bridge-over-water-during-night-time-aHb67ry0ccg",
    },
  },
  {
    naam: "Noord-Brabant",
    slug: "noord-brabant",
    plaatsen: "Eindhoven, Tilburg, Breda, 's-Hertogenbosch, Helmond, Oss en Roosendaal",
    regioTekst: `<p>Noord-Brabant heeft een sterke autotraditie. In Eindhoven staat het DAF Museum, en in de provincie zijn veel oldtimerclubs en restauratiebedrijven actief. Dat merkt u aan het aanbod: van klassieke DAF-modellen tot youngtimers die als zakenauto worden gereden.</p>
<p>Rijdt u als ondernemer in Brabant een youngtimer van de zaak? Dan heeft u een onderbouwde waarde nodig voor de bijtelling. Zie <a href="/taxatie/belastingdienst">taxatie voor de Belastingdienst</a>.</p>`,
    image: {
      src: img("1598619191784-b776b9e3bf86"),
      alt: "Stad vanuit de lucht bij daglicht",
      credit: "Vishal",
      creditUrl: "https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime-CvJvXt5_fN4",
    },
  },
  {
    naam: "Gelderland",
    slug: "gelderland",
    plaatsen: "Arnhem, Nijmegen, Apeldoorn, Ede, Doetinchem, Harderwijk en Zutphen",
    regioTekst: `<p>Gelderland is de grootste provincie van het land en met de Veluwe, de Achterhoek en het rivierengebied ook een geliefde regio voor toerritten met een klassieker. Veel liefhebbers stallen hun auto buiten de stad, in een schuur of loods. Onze taxateur komt naar die plek toe, ook als die afgelegen ligt.</p>
<p>Gebruikt u uw klassieker vooral voor ritten in het seizoen? Zorg dan dat de taxatie op tijd vernieuwd is, zodat uw verzekering bij schade de getaxeerde waarde uitkeert. Zie <a href="/taxatie/oldtimer">oldtimer taxatie</a>.</p>`,
    image: {
      src: img("1604488277305-817b4add03dc"),
      alt: "Zonlicht valt door de bomen in een bos",
      credit: "Robin van Holst",
      creditUrl: "https://unsplash.com/photos/sun-rays-coming-through-trees-D2SQc6ENhZc",
    },
  },
  {
    naam: "Limburg",
    slug: "limburg",
    plaatsen: "Maastricht, Venlo, Heerlen, Roermond, Sittard-Geleen, Weert en Kerkrade",
    regioTekst: `<p>Limburg ligt tussen België en Duitsland in. Daardoor worden hier relatief veel auto's over de grens gekocht en verkocht, en is de vergelijking met buitenlandse marktprijzen extra relevant. Onze rapporten kijken daarom naar aanbod in Nederland, Duitsland en België.</p>
<p>Het Zuid-Limburgse heuvelland is bovendien een vaste bestemming voor toerritten met klassiekers. Koopt u een auto in Duitsland of België en laat u hem hier registreren? Lees dan eerst <a href="/taxatie/bpm-import">taxatierapport voor BPM</a>.</p>`,
    image: {
      src: img("1573059399515-8184ef0ff20f"),
      alt: "Huizen tussen de bomen onder een bewolkte lucht",
      credit: "Uwe Conrad",
      creditUrl: "https://unsplash.com/photos/houses-surrounded-by-trees-under-clouds-RK0SdQ6ogxI",
    },
  },
];

for (const p of provincies) {
  taxatiePaginas.push({
    slug: `/taxatie/op-locatie/${p.slug}`,
    metaTitle: `Auto taxatie op locatie in ${p.naam} | AutoWaardeRapport`,
    metaDescription: `Auto of oldtimer laten taxeren in ${p.naam}? Een beëdigd taxateur komt bij u langs. Ondertekend rapport voor verzekeraar en Belastingdienst, vanaf €180 excl. btw.`,
    excerpt: `Een beëdigd taxateur komt in heel ${p.naam} bij u langs, ook in ${p.plaatsen.split(",")[0]} en omgeving. Voor oldtimers, verzekering, Belastingdienst en BPM.`,
    h1: `Taxatie op locatie in ${p.naam}`,
    intro: `Een beëdigd taxateur van Motorvoertuigentaxaties Nederland komt in ${p.naam} bij u thuis, op de zaak of in de stalling langs. U ontvangt een ondertekend rapport, ${T.locatieVanaf}.`,
    image: p.image,
    html: `
<h2>Taxateur aan huis in ${p.naam}</h2>
<p>Wij taxeren in heel ${p.naam}, onder meer in ${p.plaatsen}. U kiest zelf waar de taxatie plaatsvindt.</p>
<!-- AANVULLEN: naam en korte introductie van de taxateur die in ${p.naam} werkt (ervaring, specialisme, foto). -->

<h2>Waarom een taxatie op locatie in ${p.naam}?</h2>
${p.regioTekst}

<h2>Waarvoor kunt u ons inschakelen?</h2>
<ul class="checklist">
  <li><strong>Oldtimer of klassieker:</strong> waarde vastleggen voor uw verzekering. Zie <a href="/taxatie/oldtimer">oldtimer taxatie</a>.</li>
  <li><strong>Verzekering:</strong> een vaste waarde op de polis. Zie <a href="/taxatie/verzekering">taxatie voor de verzekering</a>.</li>
  <li><strong>Youngtimer van de zaak:</strong> een WEV-rapport voor de bijtelling. Zie <a href="/taxatie/belastingdienst">taxatie voor de Belastingdienst</a>.</li>
  <li><strong>Import:</strong> een fysieke opname voor de BPM-aangifte. Zie <a href="/taxatie/bpm-import">taxatierapport voor BPM</a>.</li>
  <li><strong>Total loss:</strong> onderbouwing van de waarde vóór de schade. Zie <a href="/taxatie/schade">taxatie na schade</a>.</li>
</ul>

<!-- AANVULLEN: praktijkvoorbeeld uit ${p.naam} (auto, situatie, uitkomst; met toestemming van de klant). -->

<h2>Zo werkt het</h2>
<ul class="checklist">
  <li><strong>1. Aanvraag:</strong> vul uw kenteken, postcode en een voorkeursdag in.</li>
  <li><strong>2. Afspraak:</strong> de taxateur neemt contact op en bevestigt de afspraak.</li>
  <li><strong>3. Opname:</strong> de taxateur bekijkt de auto en maakt een fotoreportage.</li>
  <li><strong>4. Rapport:</strong> u ontvangt een ondertekend rapport, geaccepteerd door verzekeraars en de Belastingdienst.</li>
</ul>
<p>Een taxatie op locatie kost ${H.locatieVanaf}. Bekijk alle prijzen op <a href="/taxatie/kosten">wat kost een autotaxatie</a> of lees meer over <a href="/taxatie/fysiek">taxatie op locatie</a>.</p>
<p><a class="button" href="/#kenteken">Vul uw kenteken in</a> of stel uw vraag via <a href="${WA}">WhatsApp</a>.</p>
`,
    faq: [
      { q: `Komt de taxateur ook naar mijn plaats in ${p.naam}?`, a: `Ja. Wij taxeren in heel ${p.naam} en de rest van Nederland, bij u thuis, op de zaak of in de stalling.` },
      { q: `Wat kost een taxatie op locatie in ${p.naam}?`, a: `${hoofdletter(T.locatieVanaf)}. U hoort de exacte prijs vooraf, bij het maken van de afspraak.` },
    ],
  });
}

// ---------------------------------------------------------------------------
// FOOTER: nieuwe kolom "Taxaties"
// ---------------------------------------------------------------------------
export const footerTaxaties = [
  { label: "Taxatie op locatie", href: "/taxatie/fysiek" },
  { label: "Oldtimer taxatie", href: "/taxatie/oldtimer" },
  { label: "Camper taxatie", href: "/taxatie/camper" },
  { label: "Motor taxatie", href: "/taxatie/motor" },
  { label: "Taxatie voor de verzekering", href: "/taxatie/verzekering" },
  { label: "Taxatie voor de Belastingdienst", href: "/taxatie/belastingdienst" },
  { label: "Taxatie na schade", href: "/taxatie/schade" },
  { label: "Bedrijfswagens en wagenpark", href: "/taxatie/bedrijfswagens" },
  { label: "Auto van de zaak naar privé", href: "/taxatie/auto-van-zaak-naar-prive" },
  { label: "BPM-taxatie bij import", href: "/taxatie/bpm-import" },
  { label: "Kosten autotaxatie", href: "/taxatie/kosten" },
];

export const footerRegio = provincies.map((p) => ({
  label: `Taxatie ${p.naam}`,
  href: `/taxatie/op-locatie/${p.slug}`,
}));
