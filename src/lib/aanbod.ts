/**
 * Schakelaar voor het uitgebreid waarderapport (26-12-2026 tijdelijk uit, 31-12-2026 weer aan op verzoek van Bas:
 * een handmatige waardebepaling door een ervaren autowaardespecialist, geen taxatie).
 * Weer aanzetten: zet deze waarde op true. Dan komen de keuze, prijzen, pagina, footerlink, mails en teksten terug.
 * Lopende dossiers en al verstuurde uitnodigingen blijven werken, ook als hij uit staat.
 */
export const UITGEBREID_TE_KOOP: boolean = true;

/** Kies de tekst of link die past bij het huidige aanbod. */
export const bijUitgebreid = <T, U>(aan: T, uit: U): T | U => (UITGEBREID_TE_KOOP ? aan : uit);

/** Wanneer een beoordeling op afstand niet genoeg is (besluit Bas 26-12-2026). Past achter "Bij ...". */
export const LOCATIE_NODIG = "zeldzame auto's, importauto's, gerestaureerde auto's en auto's met meerdere zichtbare schades";
