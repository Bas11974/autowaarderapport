import type { Metadata } from "next";
import { JuridischePagina, type Artikel } from "@/components/JuridischePagina";
import { paginaMetadata } from "@/lib/seo";

export const metadata: Metadata = paginaMetadata(
  "/privacy",
  "Privacyverklaring",
  "Hoe AutoWaardeRapport omgaat met uw persoonsgegevens.",
);

const ARTIKELEN: Artikel[] = [
  { titel: "Wie is verantwoordelijk?", leden: [
    "Oude Luttikhuys BV, handelend onder de naam AutoWaardeRapport, is verantwoordelijk voor de verwerking van uw persoonsgegevens. KvK-nummer: 08122060. Adres: Blekerstraat 174, 7513 DZ Enschede.",
    "Vragen over privacy: info@autowaarderapport.nl.",
  ]},
  { titel: "Welke gegevens we verwerken", leden: [
    "Voertuiggegevens: kenteken, kilometerstand, staat van het voertuig en de foto's die u uploadt. Gegevens uit het openbare kentekenregister van de RDW.",
    "Contactgegevens: e-mailadres, en bij een taxatie op locatie ook uw naam, telefoonnummer, adres en postcode.",
    "Betaalgegevens: we ontvangen van onze betaaldienst alleen of en wanneer u heeft betaald, geen volledige rekening- of kaartnummers.",
    "Herkomst van uw bezoek: de website of campagne waardoor u bij ons kwam en de eerste pagina die u bekeek. Dit onthouden we tijdens uw bezoek zonder cookie en slaan we op bij uw aanvraag.",
    "Gebruiksgegevens: technische gegevens die nodig zijn om de website te laten werken en te beveiligen.",
    "Neemt u contact op via WhatsApp, dan verwerken we uw telefoonnummer en berichten om uw vraag te beantwoorden. WhatsApp is een dienst van Meta, met eigen voorwaarden.",
  ]},
  { titel: "Waarvoor en op welke grondslag", leden: [
    "Om uw rapport te maken, uw taxatie in te plannen en uw abonnement uit te voeren: uitvoering van de overeenkomst.",
    "Om u de nieuwsbrief te sturen, wekelijks of maandelijks zoals u zelf kiest: alleen met uw toestemming. Afmelden kan via de link in elke nieuwsbrief.",
    "Om u na een afgeronde opdracht één keer om een review te vragen: gerechtvaardigd belang. Wilt u dat niet, laat het ons dan weten.",
    "Om te zien via welk kanaal aanvragen binnenkomen, zoals een zoekmachine of social media: gerechtvaardigd belang.",
    "Om facturen te bewaren: wettelijke verplichting.",
    "Om de website te beveiligen en te verbeteren: gerechtvaardigd belang.",
  ]},
  { titel: "Met wie we gegevens delen", leden: [
    "Met de taxateur die uw taxatie uitvoert of uw uitgebreide rapport ondertekent, voor zover nodig.",
    "Met de professional die de aanvraag voor u heeft gedaan via het portaal: alleen de status en, met uw toestemming, het rapport.",
    "Met dienstverleners die ons helpen: hosting (Vercel), database (Supabase, servers in Frankfurt), e-mail (Resend, servers in Ierland) en betalingen (Mollie). Met hen hebben we verwerkersafspraken.",
    "Sommige dienstverleners zijn gevestigd in de Verenigde Staten. Doorgifte gebeurt dan op basis van het EU-VS Data Privacy Framework of de standaardcontractbepalingen van de Europese Commissie.",
    "We verkopen uw gegevens niet.",
  ]},
  { titel: "Hoe lang we gegevens bewaren", leden: [
    "Aanvragen en rapporten: 2 jaar na levering, of zolang uw abonnement loopt.",
    "Facturen en betaalgegevens: 7 jaar, vanwege de fiscale bewaarplicht.",
    "Foto's voor het uitgebreide rapport: tot 2 jaar na levering, tenzij u ze in Mijn Garage bewaart.",
    "Nieuwsbrief: tot u zich afmeldt. Na afmelding verwijderen we uw e-mailadres uit de lijst.",
    "Geanonimiseerde waardegegevens, zonder kenteken of contactgegevens, gebruiken we om ons waardemodel te verbeteren.",
  ]},
  { titel: "Cookies", leden: [
    "Wij gebruiken cookies die nodig zijn om de website te laten werken, bijvoorbeeld om u ingelogd te houden in het portaal of in Mijn Garage. Daarvoor is geen toestemming nodig.",
    "Alleen als u daar toestemming voor geeft, plaatsen wij cookies van Google Analytics. Daarmee zien wij welke pagina's worden bezocht en hoe bezoekers de site gebruiken. Uw IP-adres wordt daarbij ingekort, wij delen geen gegevens met Google voor advertenties en wij koppelen de statistieken niet aan uw naam of kenteken. U kunt uw keuze altijd wijzigen via Cookie-instellingen onderaan elke pagina.",
    "Daarnaast meten wij bezoekersaantallen met Vercel Web Analytics. Dat gebeurt zonder cookies en zonder dat u als bezoeker herkenbaar bent.",
  ]},
  { titel: "Uw rechten", leden: [
    "U kunt uw gegevens inzien, laten verbeteren of laten verwijderen, en bezwaar maken tegen het gebruik ervan. Ook kunt u uw toestemming intrekken en uw gegevens laten overdragen.",
    "Stuur uw verzoek naar info@autowaarderapport.nl. We reageren binnen een maand.",
    "Bent u niet tevreden over hoe we met uw gegevens omgaan, dan kunt u een klacht indienen bij de Autoriteit Persoonsgegevens.",
  ]},
  { titel: "Beveiliging", leden: [
    "We beveiligen uw gegevens met passende technische en organisatorische maatregelen, zoals versleutelde verbindingen en toegangsbeperking tot de database.",
  ]},
  { titel: "Wijzigingen", leden: [
    "We kunnen deze privacyverklaring aanpassen. De datum bovenaan laat zien wanneer dat voor het laatst gebeurde.",
  ]},
];

export default function Page() {
  return (
    <JuridischePagina
      titel="Privacyverklaring"
      versie="Versie 26 december 2026"
      intro="In deze verklaring leest u welke gegevens AutoWaardeRapport verwerkt, waarom, met wie we ze delen en welke rechten u heeft."
      artikelen={ARTIKELEN}
    />
  );
}
