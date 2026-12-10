/**
 * Het gratis rapport. Zolang het waardemodel niet actief is (de data van autokopen.nl is nog niet gekoppeld),
 * heet het "Gratis autorapport" en beloven we geen dagwaarde. Zet NEXT_PUBLIC_WAARDEMODEL_ACTIEF=1 in Vercel
 * zodra de koppeling werkt: dan toont het rapport een prijsindicatie (de naam blijft "Gratis autorapport").
 * NEXT_PUBLIC omdat de naam ook in de flow (clientcode) staat; de waarde wordt bij de build ingevuld.
 */
export const WAARDEMODEL_ACTIEF = process.env.NEXT_PUBLIC_WAARDEMODEL_ACTIEF === "1";

// Op verzoek van Bas (8 december 2026) blijft de naam "Gratis autorapport", ook nu er een prijsindicatie in staat.
export const GRATIS_NAAM = "Gratis autorapport";
/** Voor in een zin: "uw gratis autorapport". */
/** Het lidwoord: "het" autorapport, "de" dagwaarde-indicatie. */
export const GRATIS_LIDWOORD = "het";
export const GRATIS_NAAM_KLEIN = "gratis autorapport";
