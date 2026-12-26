import { EX_BTW, OP_LOCATIE_VANAF_EX, prijsTekst, UITGEBREID_SPOED_EX } from "./tarieven";
import { GRATIS_LIDWOORD, GRATIS_NAAM_KLEIN, WAARDEMODEL_ACTIEF } from "./gratis-rapport";
import { bijUitgebreid, LOCATIE_NODIG, UITGEBREID_TE_KOOP } from "@/lib/aanbod";

export type FaqGroep = { titel: string; vragen: [string, string][] };

export const FAQ_GROEPEN: FaqGroep[] = [
  {
    titel: "Waarde en rapporten",
    vragen: [
      ["Hoe bepaal ik de dagwaarde van mijn auto?", "Vul uw kenteken in. We halen de gegevens op bij de RDW en vergelijken uw auto met vergelijkbare auto's die te koop staan. Kilometerstand, onderhoud en staat bepalen waar uw auto binnen die markt valt."],
      [`Is ${GRATIS_LIDWOORD} ${GRATIS_NAAM_KLEIN} echt gratis?`, "Ja. U ontvangt het rapport per mail. We vragen uw e-mailadres om het rapport te versturen; aanmelden voor de nieuwsbrief is optioneel."],
      WAARDEMODEL_ACTIEF
        ? ["Staat er altijd een prijsindicatie in het gratis autorapport?", "Nee. We geven alleen een prijsindicatie als er genoeg vergelijkbare auto's te koop staan of kort geleden verkocht zijn. Bij zeldzame auto's en klassiekers is dat vaak niet zo. Dan kunt u kiezen voor het online waarderapport."]
        : ["Staat er een waarde in het gratis autorapport?", "Nee. Het gratis autorapport bevat de RDW-gegevens, de nieuwprijs en het tellerstandoordeel van uw auto. Wilt u weten wat uw auto waard is, kies dan het online waarderapport."],
      [bijUitgebreid("Wat is het verschil tussen de vier rapporten?", "Wat is het verschil tussen de drie rapporten?"), `Het gratis rapport zet de gegevens van uw auto op een rij. Het online waarderapport toont verkoopadvies-, handels- en inruilprijs. ${bijUitgebreid("Het uitgebreide rapport is gebaseerd op uw foto's en wordt ondertekend door een taxateur. Bij een taxatie op locatie bekijkt een taxateur uw auto in het echt.", "Bij een taxatie op locatie bekijkt een beëdigd taxateur uw auto in het echt en ondertekent hij het rapport.")}`],
      ["Welk rapport heb ik nodig voor mijn verzekeraar?", "Een rapport dat ondertekend is door een beëdigd taxateur: " + bijUitgebreid("het uitgebreide waarderapport of een taxatie op locatie", "een taxatie op locatie") + ". Controleer bij uw verzekeraar welke rapporten zij accepteren."],
      ["Wat is het verschil tussen dagwaarde, handelsprijs en inruilprijs?", "De verkoopadviesprijs is wat u krijgt bij verkoop aan een particulier. De handelsprijs is wat een autobedrijf betaalt om de auto door te verkopen. De inruilprijs is wat u krijgt bij inruil, meestal het laagste bedrag."],
      ["Waar komen de gegevens van mijn auto vandaan?", "Uit de openbare registers van de RDW. Daarin staan onder meer merk, model, eerste toelating, nieuwprijs en APK-datum."],
      ["Wat als mijn auto geen Nederlands kenteken heeft?", "Dan vult u merk, model, bouwjaar en uitvoering zelf in. Ook voor geïmporteerde of buitenlandse auto's kunnen we een waarde bepalen."],
      ["Wat gebeurt er als de RDW niet bereikbaar is?", "Dan kunt u uw rapport later laten sturen: we maken het automatisch zodra de RDW weer werkt. U kunt uw auto ook zelf invullen."],
      ["Hoe actueel is de waarde?", "We gebruiken de advertenties en veilingresultaten die op het moment van uw aanvraag beschikbaar zijn. De markt verandert, dus een rapport van een jaar geleden kan afwijken."],
    ],
  },
  {
    titel: "Taxatie",
    vragen: [
      ...(UITGEBREID_TE_KOOP ? [["Hoe werkt een online taxatie?", "U beantwoordt vragen over uw auto en uploadt foto's volgens onze instructie. Een taxateur beoordeelt de gegevens en ondertekent het rapport. " + `Bij ${LOCATIE_NODIG} is een fysieke inspectie op locatie nodig.`] as [string, string]] : []),
      ...(UITGEBREID_TE_KOOP ? [["Welke foto's heb ik nodig?", "Overzichtsfoto's van alle kanten, het interieur, de motorruimte, de kilometerteller, het chassisnummer, de wielen, eventuele schade en het onderhoudsboekje. U krijgt per stap een voorbeeldfoto."] as [string, string]] : []),
      ["Wanneer kies ik een taxatie op locatie?", "Bij een bijzondere of zeer waardevolle auto, als de staat moeilijk op foto's te beoordelen is, of als uw verzekeraar een fysieke inspectie vraagt."],
      ["Hoe lang is een taxatierapport geldig?", "Dat bepaalt uw verzekeraar. De meeste vragen elke twee tot drie jaar een nieuw rapport."],
      ["Hoe snel ontvang ik mijn rapport?", "Het online waarderapport binnen 1 werkdag. " + bijUitgebreid("Het uitgebreide rapport binnen 3 werkdagen, met spoed de volgende werkdag. ", "") + "Bij een taxatie op locatie maakt u een afspraak met de taxateur."],
      ["Wie voert de taxaties uit?", "De beëdigde taxateurs van Motorvoertuigentaxaties Nederland. " + bijUitgebreid("Zij controleren en ondertekenen de uitgebreide waarderapporten en komen voor een taxatie op locatie in heel Nederland bij u langs.", "Zij komen voor een taxatie op locatie in heel Nederland bij u langs en ondertekenen het rapport.")],
      ["Wat kost een taxatie?", `Het online waarderapport kost ${prijsTekst(EX_BTW.basis)}${bijUitgebreid(`, het uitgebreide rapport ${prijsTekst(EX_BTW.online)} (met spoed ${prijsTekst(UITGEBREID_SPOED_EX)})`, "")} en een taxatie op locatie ${prijsTekst(OP_LOCATIE_VANAF_EX, { vanaf: true })}.`],
    ],
  },
  {
    titel: "Verzekering",
    vragen: [
      ["Waarom zou ik mijn klassieker laten taxeren?", "Met een taxatierapport spreekt u met uw verzekeraar een vaste waarde af. Zonder rapport krijgt u bij schade of diefstal vaak alleen de dagwaarde."],
      ["Wat als mijn auto meer waard wordt?", "Laat hem opnieuw taxeren, zeker na een restauratie of als de prijzen van uw model stijgen. Anders bent u onderverzekerd."],
      ["Accepteert elke verzekeraar een rapport van AutoWaardeRapport?", "Rapporten die een beëdigd taxateur ondertekent, worden door de meeste klassiekerverzekeraars geaccepteerd. Controleer het vooraf bij uw eigen verzekeraar."],
    ],
  },
  {
    titel: "Belastingdienst en bijtelling",
    vragen: [
      ["Wat is de youngtimerregeling?", "Voor een auto van de zaak die oud genoeg is, betaalt u 35% bijtelling over de waarde in het economisch verkeer in plaats van over de cataloguswaarde. In 2026 geldt de regeling voor auto's van 16 jaar en ouder."],
      ["Verandert de youngtimerregeling in 2027?", "Ja. De leeftijdsgrens wordt 17 jaar in 2027 en stijgt jaarlijks tot 20 jaar in 2030. Daar staat tegenover dat de bijtelling in 2028 tot en met 2030 omhooggaat van 35% naar 45% van de waarde in het economisch verkeer, en vanaf 2031 36% wordt. De Eerste Kamer heeft dit op 15 december 2026 definitief gemaakt."],
      ["Wat is de waarde in het economisch verkeer (WEV)?", "Het bedrag dat u redelijkerwijs moet betalen om de auto in die staat te kopen. De Belastingdienst kan om een onderbouwing vragen, bijvoorbeeld met een taxatierapport."],
      ["Wat is de pseudo-eindheffing?", "Vanaf 1 januari 2027 betaalt een werkgever 12% per jaar over de cataloguswaarde van een fossiele auto van de zaak die ook privé wordt gebruikt. De heffing komt bovenop de bijtelling. Bij een auto ouder dan 25 jaar telt de waarde in het economisch verkeer in plaats van de cataloguswaarde."],
      ["Wat is de greentimerregeling?", "Een lagere bijtelling van 14% over de cataloguswaarde voor volledig elektrische auto's van 5 tot 8 jaar oud, voor maximaal 3 jaar. De regeling gaat in 2029 in."],
      ["Heb ik een taxatie nodig bij BPM voor import?", "Niet verplicht, maar een taxatierapport kan de BPM verlagen als de auto meer is afgeschreven dan de standaardtabel aanneemt."],
    ],
  },
  {
    titel: "Kosten, betalen en abonnement",
    vragen: [
      ["Hoe kan ik betalen?", "Met iDEAL en andere gangbare betaalmethoden. U ontvangt een factuur per mail."],
      ["Wat is Mijn Garage?", "Uw digitale autodossier: bewaar facturen, APK-rapporten en foto's, volg de marktwaarde van uw auto en ontvang elke twee jaar een ondertekend hertaxatierapport."],
      ["Wat kost Mijn Garage?", "€ 9 per maand of € 99 per jaar, plus € 9 per maand voor elke extra auto."],
      ["Kan ik Mijn Garage opzeggen?", "Ja, het maandabonnement is maandelijks opzegbaar. Het jaarabonnement loopt tot het einde van het jaar."],
    ],
  },
  {
    titel: "Voor professionals",
    vragen: [
      ["Kan ik als accountant of dealer taxaties aanvragen voor klanten?", "Ja. In het portaal vult u het kenteken en de klantgegevens in; uw klant krijgt een link om zelf de afspraak in te plannen en te betalen."],
    ],
  },
  {
    titel: "Privacy",
    vragen: [
      ["Wat doet AutoWaardeRapport met mijn kenteken en e-mailadres?", "We gebruiken ze om uw rapport te maken en te versturen. Uw e-mailadres gebruiken we alleen voor de nieuwsbrief als u daarvoor kiest."],
      ["Waar worden mijn gegevens opgeslagen?", "In een database in de Europese Unie (Frankfurt). We verkopen uw gegevens niet."],
    ],
  },
];
