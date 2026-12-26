import type { Metadata } from "next";
import { JuridischePagina, type Artikel } from "@/components/JuridischePagina";
import { paginaMetadata } from "@/lib/seo";

export const metadata: Metadata = paginaMetadata(
  "/voorwaarden",
  "Algemene voorwaarden",
  "Algemene voorwaarden van AutoWaardeRapport, een dienst van Oude Luttikhuys BV.",
);

const ARTIKELEN: Artikel[] = [
  { titel: "Wie wij zijn", leden: [
    "AutoWaardeRapport is een handelsnaam van Oude Luttikhuys BV, ingeschreven bij de Kamer van Koophandel onder nummer 08122060, gevestigd aan de Blekerstraat 174, 7513 DZ Enschede. Btw-nummer: NL814032400B02.",
    "Contact: info@autowaarderapport.nl of via WhatsApp op +31 6 14991488.",
  ]},
  { titel: "Begrippen", leden: [
    "Klant: iedere natuurlijke persoon of rechtspersoon die een dienst van AutoWaardeRapport afneemt.",
    "Consument: een klant die handelt voor doeleinden buiten zijn bedrijf of beroep.",
    "Rapport: het gratis rapport, het online waarderapport of het uitgebreide waarderapport.",
    "Taxatie op locatie: een inspectie van het voertuig door een beëdigd taxateur van Motorvoertuigentaxaties Nederland.",
    "Taxateur: een beëdigd taxateur van Motorvoertuigentaxaties Nederland, die de taxaties op locatie uitvoert.",
    "Aanbrenger: een professional die via het portaal taxaties voor zijn klanten aanvraagt.",
  ]},
  { titel: "Toepasselijkheid", leden: [
    "Deze voorwaarden gelden voor alle aanbiedingen, aanvragen en overeenkomsten van AutoWaardeRapport.",
    "Afwijkingen gelden alleen als we die schriftelijk met u hebben afgesproken.",
  ]},
  { titel: "Onze diensten", leden: [
    "Het gratis rapport en het online waarderapport zijn indicatief. Ze zijn gebaseerd op gegevens van de RDW, vergelijkbare aanbiedingen en uw eigen opgaven, en worden niet door een taxateur beoordeeld.",
    "Het uitgebreide waarderapport wordt beoordeeld door een ervaren autowaardespecialist, op basis van de gegevens en foto's die u aanlevert. Het is geen taxatie door een beëdigd taxateur, tenzij het rapport vermeldt dat een taxateur het heeft ondertekend.",
    "Een taxatie op locatie wordt uitgevoerd door een beëdigd taxateur van Motorvoertuigentaxaties Nederland. De taxateur is verantwoordelijk voor de inhoud van zijn taxatierapport.",
    "Een waardebepaling is een deskundige schatting op een bepaald moment. Wij garanderen niet dat de auto voor dat bedrag verkocht, verzekerd of door de Belastingdienst geaccepteerd wordt.",
    "Of een verzekeraar of de Belastingdienst een rapport accepteert, bepalen zij zelf. Controleer dat vooraf.",
  ]},
  { titel: "Uw gegevens en foto's", leden: [
    "U bent verantwoordelijk voor de juistheid van de gegevens en foto's die u aanlevert. U bevestigt bij het indienen dat ze naar waarheid zijn.",
    "Blijken gegevens onjuist of onvolledig, dan kan de waarde in het rapport afwijken. De beoordelaar of taxateur mag een rapport in dat geval aanpassen of weigeren te ondertekenen.",
  ]},
  { titel: "Prijzen en betaling", leden: [
    "Op de website ziet u prijzen standaard exclusief btw. Onderaan elke pagina kunt u kiezen voor prijzen inclusief btw. U betaalt altijd het bedrag inclusief 21% btw; voordat u betaalt, ziet u dat totaalbedrag. Actuele prijzen staan op de website.",
    "Betaling gebeurt vooraf via de betaalmethoden op de website. Een betaald rapport of een betaalde taxatie wordt pas uitgevoerd na ontvangst van de betaling.",
    "Bij een taxatie op locatie kunnen voorrijkosten gelden. Die ziet u voordat u betaalt.",
  ]},
  { titel: "Levering", leden: [
    "Het gratis rapport ontvangt u in principe binnen enkele minuten per e-mail, het online waarderapport binnen 1 werkdag.",
    "Het uitgebreide waarderapport ontvangt u binnen 3 werkdagen na ontvangst van alle gegevens en foto's, of de volgende werkdag als u voor spoed kiest.",
    "Kunnen we een levertijd niet halen, bijvoorbeeld door een storing bij de RDW, dan laten we u dat weten. Bij spoed die niet wordt gehaald, betalen we de spoedtoeslag terug.",
  ]},
  { titel: "Herroepingsrecht voor consumenten", leden: [
    "Als consument heeft u bij aankoop op afstand in principe 14 dagen bedenktijd.",
    "Rapporten zijn digitale inhoud die direct wordt geleverd. Door uw aanvraag te bevestigen, stemt u in met directe levering en verklaart u dat u daarmee uw herroepingsrecht verliest zodra de levering begint.",
    "Bij een taxatie op locatie kunt u kosteloos annuleren tot 48 uur voor de afspraak. Daarna kunnen kosten in rekening worden gebracht. Als de taxatie met uw instemming binnen de bedenktijd volledig is uitgevoerd, vervalt het herroepingsrecht.",
  ]},
  { titel: "Abonnement Mijn Garage", leden: [
    "Mijn Garage kunt u afsluiten per maand of per jaar.",
    "Een maandabonnement kunt u op elk moment opzeggen tegen het einde van de lopende maand.",
    "Een jaarabonnement wordt na het eerste jaar stilzwijgend voortgezet voor onbepaalde tijd. Daarna kunt u op elk moment opzeggen met een opzegtermijn van ten hoogste één maand.",
    "Het hertaxatierapport elke twee jaar is inbegrepen zolang het abonnement ten minste twee jaar ononderbroken loopt. Een taxatie op locatie is niet inbegrepen.",
  ]},
  { titel: "Portaal en vergoeding voor aanbrengers", leden: [
    "Aanbrengers ontvangen € 10 per taxatie op locatie die via hun aanvraag is uitgevoerd en betaald.",
    "De vergoeding wordt maandelijks uitbetaald op basis van een overzicht in het portaal.",
    "Aanbrengers zijn zelf verantwoordelijk voor eventuele beroepsregels over vergoedingen van derden en voor het informeren van hun klanten.",
  ]},
  { titel: "Aansprakelijkheid", leden: [
    "Onze aansprakelijkheid is beperkt tot het bedrag dat u voor de betreffende dienst hebt betaald.",
    "We zijn niet aansprakelijk voor indirecte schade, zoals gemiste verkoopopbrengst of een hogere belastingaanslag.",
    "Deze beperkingen gelden niet bij opzet of grove nalatigheid.",
  ]},
  { titel: "Klachten", leden: [
    "Klachten kunt u mailen naar info@autowaarderapport.nl of sturen via WhatsApp. We reageren binnen 14 dagen.",
    "Komen we er samen niet uit, dan kunt u als consument uw klacht voorleggen via het Europese ODR-platform of aan de bevoegde rechter.",
  ]},
  { titel: "Toepasselijk recht", leden: [
    "Op deze voorwaarden en alle overeenkomsten is Nederlands recht van toepassing.",
    "We mogen deze voorwaarden wijzigen. Voor lopende abonnementen laten we wijzigingen vooraf weten.",
  ]},
];

export default function Page() {
  return (
    <JuridischePagina
      titel="Algemene voorwaarden"
      versie="Versie 26 december 2026"
      intro="Deze voorwaarden gelden als u een rapport, taxatie of abonnement afneemt via AutoWaardeRapport, of als u als professional het portaal gebruikt."
      artikelen={ARTIKELEN}
    />
  );
}
