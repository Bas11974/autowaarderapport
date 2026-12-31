import { btwLabelHtml, EX_BTW, prijsHtml, prijsTekst } from "@/lib/tarieven";

/** Inhoud van /inruilwaarde-auto (31-12-2026). Geen vaste percentages: die verschillen per auto en per autobedrijf. */

const TH = `style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd"`;
const TD = `style="padding:.5rem;vertical-align:top"`;
const tabel = (koppen: string[], rijen: string[][]) =>
  `<table style="margin:1.5rem auto;max-width:720px;width:100%;border-collapse:collapse">
<tr>${koppen.map((k) => `<th ${TH}>${k}</th>`).join("")}</tr>
${rijen.map((r) => `<tr>${r.map((c) => `<td ${TD}>${c}</td>`).join("")}</tr>`).join("\n")}
</table>`;

export const INRUIL_HTML = `
<h2>Inruilwaarde, handelsprijs en verkoopprijs: wat is het verschil?</h2>
<p>Eén auto heeft meerdere waardes. Het hangt ervan af wie de koper is en wie het werk en het risico van de verkoop draagt.</p>
${tabel(
  ["Waarde", "Wat betekent het?", "Wanneer gebruikt u het?"],
  [
    ["Inruilprijs", "Wat u bij een autobedrijf krijgt als u tegelijk een andere auto koopt. Meestal het laagste bedrag.", "Bij een gesprek met de dealer"],
    ["Handelsprijs", "Wat een autobedrijf betaalt om de auto door te verkopen.", "Bij verkoop aan een autobedrijf zonder nieuwe aankoop"],
    ["Verkoopadviesprijs", "Wat u redelijkerwijs krijgt als u zelf aan een particulier verkoopt.", "Bij particuliere verkoop"],
  ],
)}
<p>Meer uitleg over deze begrippen staat in <a href="/nieuws/dagwaarde-handelsprijs-inruilprijs-verschil">dagwaarde, handelsprijs en inruilprijs</a>.</p>

<h2>Zo berekent u de inruilwaarde van uw auto</h2>
<ul class="checklist">
  <li><strong>1. Zoek vergelijkbare auto's:</strong> hetzelfde model en bouwjaar, dezelfde motor en een vergelijkbare kilometerstand.</li>
  <li><strong>2. Corrigeer de vraagprijs:</strong> een vraagprijs is nog geen verkoopprijs. Een autobedrijf rekent bovendien garantie en btw mee.</li>
  <li><strong>3. Trek de kosten van het autobedrijf af:</strong> denk aan herstel, onderhoud, poetsen, garantie, stalling en marge.</li>
  <li><strong>4. Kijk naar uw eigen auto:</strong> schade, versleten banden, een APK die bijna verloopt of ontbrekend onderhoud drukken het bod.</li>
</ul>
<p>Dit hoeft u niet zelf uit te zoeken. Het <a href="/waarderapport">online waarderapport</a> zet de verkoopadviesprijs, de handelsprijs en de inruilprijs van uw auto naast elkaar.</p>

<h2>Waarom krijgt u bij inruil minder?</h2>
<p>Het autobedrijf moet uw auto nakijken, verkoopklaar maken en met garantie verkopen. Ook loopt het bedrijf het risico dat de auto lang blijft staan of in prijs daalt. Daar staat tegenover dat u geen advertentie plaatst, geen proefritten regelt en in één keer klaar bent.</p>

<h2>Inruilen of zelf verkopen?</h2>
${tabel(
  ["", "Inruilen", "Zelf verkopen"],
  [
    ["Opbrengst", "Meestal lager", "Meestal hoger"],
    ["Werk", "Weinig: het autobedrijf regelt de verkoop", "U maakt foto's, plaatst een advertentie en ontvangt kopers"],
    ["Snelheid", "Direct bij aankoop van de andere auto", "Hangt af van vraag en prijs"],
    ["Past bij", "U wilt snel en zonder gedoe wisselen", "U heeft tijd en een gewilde auto"],
  ],
)}

<h2>Is het inruilbod van de dealer goed?</h2>
<p>Kijk niet alleen naar het inruilbedrag. Een hoog bod kan samengaan met minder korting op de auto die u koopt. Reken daarom met het bedrag dat u uiteindelijk bijbetaalt.</p>
${tabel(
  ["Voorbeeld", "Prijs nieuwe auto", "Inruilbod", "U betaalt bij"],
  [
    ["Dealer A", "€ 20.000", "€ 7.000", "€ 13.000"],
    ["Dealer B", "€ 19.000", "€ 6.500", "€ 12.500"],
  ],
)}
<p>Dealer A biedt in dit voorbeeld meer voor uw auto, maar bij dealer B bent u € 500 goedkoper uit.</p>

<h2>Zo haalt u een beter inruilbod</h2>
<ul class="checklist">
  <li><strong>Ken uw waarde vooraf:</strong> met een onderbouwd bedrag onderhandelt u makkelijker.</li>
  <li><strong>Vraag meer biedingen:</strong> leg uw auto bij minstens twee of drie autobedrijven voor.</li>
  <li><strong>Neem de historie mee:</strong> onderhoudsboekje, facturen, beide sleutels en het laatste APK-rapport.</li>
  <li><strong>Maak de auto schoon:</strong> een verzorgde auto is beter te beoordelen.</li>
  <li><strong>Meld schade eerlijk:</strong> het autobedrijf ziet het toch, en achteraf bijstellen kost u onderhandelingsruimte.</li>
  <li><strong>Laat het bod vastleggen:</strong> vraag tot welke datum en tot welke kilometerstand het geldt.</li>
</ul>

<h2>Welk rapport past bij uw vraag?</h2>
${tabel(
  ["Rapport", "Waarvoor", `Prijs (${btwLabelHtml})`],
  [
    [`<a href="/dagwaarde-rapport">Gratis autorapport</a>`, "De RDW-gegevens van uw auto op een rij.", "Gratis"],
    [`<a href="/waarderapport">Online waarderapport</a>`, "Verkoopadviesprijs, handelsprijs en inruilprijs, met de vergelijkbare auto's.", prijsHtml(EX_BTW.basis, { label: false })],
    [`<a href="/taxatie/fysiek">Taxatie op locatie</a>`, "Een klassieker, zeldzame uitvoering of gerestaureerde auto. Ondertekend door een beëdigd taxateur.", prijsHtml(EX_BTW.klassieker, { vanaf: true, label: false })],
  ],
)}
<p>Heeft u een oudere of bijzondere auto? Bekijk dan eerst de <a href="/dagwaarde">dagwaarde per model</a>. Bij klassiekers zegt een gewone inruilprijs weinig, omdat staat en originaliteit daar zwaar meetellen.</p>
<p><a class="button" href="/#kenteken">Vul uw kenteken in</a></p>
`;

export const INRUIL_FAQ: { q: string; a: string }[] = [
  { q: "Wat is mijn auto waard bij inruil?", a: `Dat hangt af van model, bouwjaar, kilometerstand, onderhoud en schade, en van hoe gewild de auto is. Het online waarderapport toont de inruilprijs naast de handelsprijs en de verkoopadviesprijs. Het kost ${prijsTekst(EX_BTW.basis)}.` },
  { q: "Kan ik de inruilwaarde van mijn auto gratis berekenen?", a: "U kunt zelf een schatting maken door vergelijkbare auto's te zoeken en de kosten en marge van het autobedrijf eraf te halen. Met het gratis autorapport heeft u de RDW-gegevens van uw auto alvast bij de hand. De inruilprijs zelf staat in het online waarderapport." },
  { q: "Is de inruilwaarde hetzelfde als de dagwaarde?", a: "Nee. De dagwaarde is een algemene term voor wat een auto op dit moment waard is. De inruilwaarde is wat een autobedrijf u betaalt bij aankoop van een andere auto en ligt meestal lager dan wat u bij particuliere verkoop krijgt." },
  { q: "Kan ik onderhandelen over de inruilprijs?", a: "Ja. Vraag bij meer autobedrijven een bod en vergelijk steeds het bedrag dat u moet bijbetalen. Een onderbouwde waarde en een complete onderhoudshistorie helpen in het gesprek." },
  { q: "Moet ik schade herstellen voordat ik inruil?", a: "Niet altijd. Een autobedrijf kan schade vaak goedkoper herstellen dan u. Vraag eerst een bod met de schade en vergelijk het verschil met de reparatiekosten." },
];
