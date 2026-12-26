/** Fasen van een aanvraag in het beheer. Gedeeld door server en het kanbanbord. */

export const FASEN = {
  wacht: "Wacht op klant",
  plannen: "Te plannen",
  ingepland: "Ingepland",
  beoordelen: "Te beoordelen",
  verstuurd: "Rapport verstuurd",
  afgerond: "Afgerond",
  geannuleerd: "Geannuleerd",
} as const;
export type Fase = keyof typeof FASEN;
export type AanvraagSoort = "afspraak" | "dossier" | "verzoek";

/** Naar welke status een kaart gaat als je hem naar een andere kolom sleept. null = niet toegestaan. */
export const NAAR_STATUS: Record<AanvraagSoort, Partial<Record<Fase, string>>> = {
  afspraak: { wacht: "open", plannen: "aangevraagd", ingepland: "bevestigd", afgerond: "uitgevoerd", geannuleerd: "geannuleerd" },
  dossier: { wacht: "open", beoordelen: "ingediend", geannuleerd: "geannuleerd" },
  verzoek: { wacht: "geopend", plannen: "geboekt", afgerond: "uitgevoerd", geannuleerd: "geannuleerd" },
};
