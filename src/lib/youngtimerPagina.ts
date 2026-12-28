import { btwLabelHtml, EX_BTW, prijsHtml, prijsTekst } from "@/lib/tarieven";

/**
 * Inhoud van /youngtimerregeling (28-12-2026). De pagina gaat vooral over het vaststellen van de WEV.
 * Fiscale feiten alleen uit Belastingdienst en Eerste Kamer; de links staan onderaan de tekst.
 */

const BD = "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting";
const BRON = {
  waarde: `${BD}/inkomstenbelasting_voor_ondernemers/privegebruik_auto/waarde_van_de_auto`,
  bijtelling2026: `${BD}/veranderingen-inkomstenbelasting-2026/bijtelling-privegebruik-auto-2026`,
  amendement: "https://www.eerstekamer.nl/behandeling/20261110/amendement_van_de_leden_stoffer_en/document3/f=/vn2leuyrrsn7.pdf",
  brief: "https://www.eerstekamer.nl/brief_in/20261118/gevolgen_aangenomen_amendementen/f=/vn2rd84dutqz.pdf",
  stemming: "https://www.eerstekamer.nl/nieuws/20261215/senaat_stemt_voor_pakket",
};

const extern = (url: string, tekst: string) => `<a href="${url}" target="_blank" rel="noopener">${tekst}</a>`;

const tabel = (koppen: string[], rijen: string[][]) =>
  `<table style="margin:1.5rem auto;max-width:720px;width:100%;border-collapse:collapse">
<tr>${koppen.map((k) => `<th style="text-align:left;padding:.5rem;border-bottom:1px solid #ddd">${k}</th>`).join("")}</tr>
${rijen.map((r) => `<tr>${r.map((c) => `<td style="padding:.5rem;vertical-align:top">${c}</td>`).join("")}</tr>`).join("\n")}
</table>`;

const bedrag = (n: number) => `€ ${n.toLocaleString("nl-NL")}`;
/** Rekenvoorbeeld: bijtelling per jaar bij een gekozen WEV, voor 35%, 45% en 36%. */
const voorbeeld = [8000, 10000, 12000].map((wev) => [wev, ...[35, 45, 36].map((p) => (wev * p) / 100)].map(bedrag));

export const YOUNGTIMER_HTML = `
<h2>Valt uw auto onder de regeling?</h2>
<p>De datum waarop de auto voor het eerst in gebruik is genomen, bepaalt of hij oud genoeg is. De leeftijdsgrens stijgt tot en met 2030 elk jaar met één jaar.</p>
${tabel(
  ["Jaar", "Auto ouder dan", "Bijtelling over de WEV"],
  [
    ["2026", "16 jaar", "35%"],
    ["2027", "17 jaar", "35%"],
    ["2028", "18 jaar", "45%"],
    ["2029", "19 jaar", "45%"],
    ["2030", "20 jaar", "45%"],
    ["Vanaf 2031", "20 jaar", "36%"],
  ],
)}
<p>Per jaar van eerste ingebruikname komt dat hierop neer:</p>
${tabel(
  ["Eerste ingebruikname", "Wat betekent dat?"],
  [
    ["2009 of eerder", "De auto is elk jaar oud genoeg. U rekent met de WEV."],
    ["2010", "Tot en met 2030 bereikt de auto de grens steeds pas in de loop van het jaar: 17 jaar in 2027, 18 jaar in 2028, enzovoort. Tot die dag telt de catalogusprijs, tenzij het overgangsrecht geldt."],
    ["2011", "De auto is pas oud genoeg als hij in 2031 de leeftijd van 20 jaar bereikt."],
    ["2012 of later", "Vanaf de dag dat de auto ouder is dan 20 jaar, dus op zijn vroegst in 2032."],
  ],
)}

<h2>Overgangsrecht: stond de auto er eind 2025 al?</h2>
<p>Voor een auto die uiterlijk op 31 december 2025 al ter beschikking stond en in 2025 de leeftijd van 15 jaar bereikte, blijft de youngtimerregeling van toepassing. Het Belastingplan 2027 verlengt dat tot en met 2030. Dat is vooral van belang bij auto's uit 2010. Laat uw boekhouder controleren of uw auto hieronder valt en met welk percentage u dan rekent.</p>

<h2>Wat is de WEV precies?</h2>
<p>De Belastingdienst omschrijft de waarde in het economisch verkeer als de prijs die u normaal zou krijgen als u de auto verkoopt. De catalogusprijs van toen speelt geen rol meer. Verwar de WEV ook niet met deze bedragen:</p>
<ul class="checklist">
  <li><strong>Boekwaarde:</strong> de aanschafprijs min de afschrijving. Dat is een administratief bedrag en zegt niets over de markt.</li>
  <li><strong>Vraagprijs:</strong> wat een verkoper hoopt te krijgen. De uiteindelijke verkoopprijs kan lager zijn.</li>
  <li><strong>Prijsindicatie op kenteken:</strong> een bandbreedte op basis van vergelijkbare auto's. De staat van uw eigen auto is daarvoor niet bekeken.</li>
</ul>

<h2>Zo stelt u de WEV vast en onderbouwt u hem</h2>
<ul class="checklist">
  <li><strong>1. Bepaal de datum:</strong> een waarde hoort bij een moment. Spreek met uw boekhouder af welke datum u nodig heeft.</li>
  <li><strong>2. Leg de auto vast:</strong> noteer kenteken, uitvoering, opties en kilometerstand en maak foto's van buitenkant, interieur en schades.</li>
  <li><strong>3. Verzamel de historie:</strong> onderhoudsboekje, facturen, aankoopnota en eerdere taxatierapporten.</li>
  <li><strong>4. Vergelijk met de markt:</strong> zoek auto's met hetzelfde model, bouwjaar, dezelfde motor en een vergelijkbare kilometerstand. Bewaar de advertenties met datum, want ze verdwijnen.</li>
  <li><strong>5. Corrigeer voor verschillen:</strong> kilometerstand, onderhoud, roest, schade en uitvoering maken een auto meer of minder waard dan het vergelijkingsmateriaal.</li>
  <li><strong>6. Bewaar de onderbouwing:</strong> doe het rapport en de stukken bij uw administratie, zodat u later kunt laten zien hoe het bedrag tot stand kwam.</li>
</ul>
<p>Bij een <a href="/taxatie/belastingdienst">WEV-taxatie</a> neemt een beëdigd taxateur van <a href="/taxateurs/mtn">Motorvoertuigentaxaties Nederland</a> de beoordeling van u over. Hij bekijkt de auto op locatie en ondertekent het rapport. Lees vooraf hoe u zich <a href="/voorbereiding-taxatie">voorbereidt op de taxatie</a>.</p>

<h2>Rekenvoorbeeld: wat doet de WEV met de bijtelling?</h2>
<p>De bedragen hieronder zijn een voorbeeld. De bijtelling is het bedrag dat per jaar bij uw winst of loon wordt opgeteld, dus niet de belasting die u betaalt.</p>
${tabel(["WEV", "2026 en 2027 (35%)", "2028 tot en met 2030 (45%)", "Vanaf 2031 (36%)"], voorbeeld)}
<p>In dit voorbeeld scheelt € 2.000 verschil in WEV bij 35% een bedrag van € 700 aan bijtelling per jaar. Een te hoge schatting kost u dus geld. Een te lage schatting is lastig te verdedigen als de Belastingdienst ernaar vraagt.</p>

<h2>Welk rapport past bij uw vraag?</h2>
${tabel(
  ["Rapport", "Waarvoor", `Prijs (${btwLabelHtml})`],
  [
    [`<a href="/dagwaarde-rapport">Gratis autorapport</a>`, "Eerste indruk en RDW-gegevens. Geen onderbouwing van de WEV.", "Gratis"],
    [`<a href="/waarderapport">Online waarderapport</a>`, "Indicatie op basis van vergelijkbare auto's. Niet ondertekend.", prijsHtml(EX_BTW.basis, { label: false })],
    [`<a href="/taxatie/fysiek">WEV-taxatie op locatie</a>`, "Ondertekend rapport van een beëdigd taxateur, voor uw administratie en de Belastingdienst.", prijsHtml(EX_BTW.youngtimerWev, { label: false })],
  ],
)}
<p>Wilt u eerst zien wat uw model ongeveer doet? Bekijk de <a href="/dagwaarde/youngtimers">waarde van populaire youngtimers</a>. Haalt u de auto uit de zaak, lees dan verder bij <a href="/taxatie/auto-van-zaak-naar-prive">auto van de zaak naar privé</a>. Meer over de algemene regels staat bij <a href="/bijtelling">bijtelling</a>.</p>
<p><a class="button" href="/#kenteken">Vraag een WEV-rapport aan</a></p>

<h2>Bronnen</h2>
<p>Belastingdienst: ${extern(BRON.waarde, "waarde van de auto")} en ${extern(BRON.bijtelling2026, "bijtelling privégebruik auto 2026")}. Eerste Kamer: ${extern(BRON.stemming, "stemming over het Belastingplan 2027 op 15 december 2026")}, ${extern(BRON.amendement, "amendement over de leeftijdsgrens en het overgangsrecht")} en ${extern(BRON.brief, "brief over de aangenomen amendementen")}. Bijgewerkt op 28 december 2026. Deze uitleg is geen fiscaal advies.</p>
`;

export const YOUNGTIMER_FAQ: { q: string; a: string }[] = [
  { q: "Wie taxeert een youngtimer voor de bijtelling?", a: `Een onafhankelijk taxateur. Bij AutoWaardeRapport komt een beëdigd taxateur van Motorvoertuigentaxaties Nederland bij u langs. Hij beoordeelt de auto en ondertekent het rapport met de WEV. Dat kost ${prijsTekst(EX_BTW.youngtimerWev)}.` },
  { q: "Hoe bepaal ik de WEV van mijn youngtimer?", a: "Vergelijk uw auto met auto's van hetzelfde model, bouwjaar en een vergelijkbare kilometerstand, en corrigeer voor staat, onderhoud en uitvoering. Leg de datum en het vergelijkingsmateriaal vast. Een taxateur doet dit voor u en ondertekent de uitkomst." },
  { q: "Is een schermafdruk van een advertentie genoeg als onderbouwing?", a: "Een advertentie laat alleen een vraagprijs van een andere auto zien. De staat en de kilometerstand van uw eigen auto staan er niet in. Een taxatierapport beschrijft uw auto zelf en laat zien hoe de waarde tot stand kwam." },
  { q: "Welke leeftijdsgrens geldt voor een youngtimer in 2027?", a: "In 2027 moet de auto ouder zijn dan 17 jaar. De grens wordt 18 jaar in 2028, 19 jaar in 2029 en 20 jaar vanaf 2030. De Eerste Kamer nam het Belastingplan 2027 aan op 15 december 2026." },
  { q: "Hoeveel bijtelling betaal ik over een youngtimer?", a: "In 2026 en 2027 is de bijtelling 35% van de WEV. In 2028 tot en met 2030 is dat 45% en vanaf 2031 36%. Bij een WEV van € 10.000 is de bijtelling in 2027 dus € 3.500 per jaar. Dat bedrag telt mee bij uw winst of loon." },
  { q: "Wat als mijn auto in de loop van het jaar oud genoeg wordt?", a: "Dan telt tot die dag de catalogusprijs en vanaf die dag de WEV. Valt uw auto onder het overgangsrecht, dan kan dat anders zijn. Vraag dit na bij uw boekhouder." },
];
