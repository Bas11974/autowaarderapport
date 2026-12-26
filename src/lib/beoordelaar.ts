/**
 * Wie het rapport beoordeelt, bepaalt wat erin mag staan.
 * Alleen een rapport van een beëdigde taxateur van MTN heet "Taxatierapport" en verwijst naar artikel 7:960 BW.
 * In een rapport zonder zo'n taxateur komt het woord "taxatie" niet voor (besluit Bas 26-12-2026): het is een waardebepaling.
 * Enige uitzondering: de verwijzing naar de dienst "taxatie op locatie".
 * In alle andere gevallen, ook als er nog geen naam is ingevuld, is het een "Uitgebreid autowaarderapport".
 */
/** Keuzelijst in het beheer. Een nieuwe MTN-taxateur ook toevoegen aan TEAMFOTOS (components/Taxateurs.tsx) en aan ERKEND hieronder. */
export const MTN_TAXATEURS = ["Christiaan de Klerk", "Jeroen van den Broek", "Jeroen Lambalk", "Chris van Schoonhoven", "Joël Verstrate"];
export const EIGEN_BEOORDELAARS = ["Bas Oude Luttikhuis"];
export const isBeoordelaar = (naam: string) => [...MTN_TAXATEURS, ...EIGEN_BEOORDELAARS].includes(naam);

/** Op achternaam, zodat ook oude dossiers met een vrij ingevulde naam ("C. de Klerk") kloppen. */
const ERKEND = /\b(de klerk|van den broek|lambalk|van schoonhoven|verstrate)\b/i;
export const isErkendTaxateur = (naam?: string | null) => ERKEND.test(naam ?? "");

type Metadossier = { product: string; beoordeeld_door?: string | null };
export const rapportNaam = (d: Metadossier) =>
  d.product !== "uitgebreid" ? "Waarderapport" : isErkendTaxateur(d.beoordeeld_door) ? "Taxatierapport" : "Uitgebreid autowaarderapport";

/** Ervaring van de beoordelaar, voor in het rapport. Alleen functies die aantoonbaar zijn. */
const PROFIELEN: { naam: RegExp; ervaring: string[]; omschrijving: string }[] = [
  {
    naam: /luttikhu[iy]s/i,
    // Tekst van Bas, 26-12-2026
    omschrijving: "een ervaren en onafhankelijke autowaardespecialist met 40 jaar ervaring in de autobranche",
    ervaring: [
      "10 jaar waardebepaling bij inkoop voor een grote autodealer",
      "1 jaar en 9 maanden waardebepaling bij inkoop in de autodemontagebranche, voor export-, schade- en demontagevoertuigen bij Van der Ven Autorecycling in Roosendaal",
      "10 jaar waardebepaling bij ikwilvanmijnautoaf.nl, een van de grootste online voertuigbemiddelaars van Nederland",
      "Al 40 jaar zelf trotse eigenaar van diverse oldtimers en youngtimers, met restauratieprojecten in eigen beheer uitgevoerd",
    ],
  },
];
export const ervaringVan = (naam?: string | null) => PROFIELEN.find((p) => p.naam.test(naam ?? ""))?.ervaring ?? [];
export const omschrijvingVan = (naam?: string | null) => PROFIELEN.find((p) => p.naam.test(naam ?? ""))?.omschrijving;
