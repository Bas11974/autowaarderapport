import { EX_BTW, OP_LOCATIE_VANAF_EX, prijsTekst, UITGEBREID_SPOED_EX } from "@/lib/tarieven";
import { GRATIS_NAAM, WAARDEMODEL_ACTIEF } from "./gratis-rapport";
import { LOCATIE_NODIG, UITGEBREID_TE_KOOP } from "@/lib/aanbod";

export type ProductId = "gratis" | "basis" | "uitgebreid" | "fysiek";

export type Product = {
  id: ProductId;
  naam: string;
  /** Prijs als vaste tekst (mail, bestelpagina's zonder schakelaar). */
  prijs: string;
  /** Bedrag exclusief btw; ontbreekt bij gratis. */
  ex?: number;
  vanaf?: boolean;
  levertijd: string;
  /** Totaalprijs met spoed, exclusief btw. */
  spoedEx?: number;
  voorWie: string;
  bevat: string[];
  ondertekend: boolean;
  /** Beperking die de klant vóór het bestellen moet weten. */
  letop?: string;
};

export const PRODUCTEN: Product[] = [
  {
    id: "gratis",
    naam: GRATIS_NAAM,
    prijs: "Gratis",
    levertijd: "Direct in uw mail",
    voorWie: "U wilt de gegevens van uw auto op een rij.",
    bevat: WAARDEMODEL_ACTIEF
      ? ["RDW-gegevens en nieuwprijs", "Tellerstandoordeel van de RDW", "Hoeveel er nog op kenteken staan in Nederland", "Prijsindicatie"]
      : ["RDW-gegevens en nieuwprijs", "Tellerstandoordeel van de RDW", "Hoeveel er nog op kenteken staan in Nederland"],
    ondertekend: false,
  },
  {
    id: "basis",
    naam: "Online waarderapport",
    prijs: prijsTekst(EX_BTW.basis),
    ex: EX_BTW.basis,
    levertijd: "Binnen 1 werkdag",
    voorWie: "U gaat verkopen, inruilen of onderhandelen.",
    bevat: [
      "Verkoopadvies-, handels- en inruilprijs",
      "Staat en kilometerstand meegewogen",
      "Vergelijkbare auto's te koop",
    ],
    ondertekend: false,
  },
  {
    id: "uitgebreid",
    naam: "Uitgebreid waarderapport",
    prijs: prijsTekst(EX_BTW.online),
    ex: EX_BTW.online,
    levertijd: "Binnen 3 werkdagen",
    spoedEx: UITGEBREID_SPOED_EX,
    voorWie: "U wilt een handmatig bepaalde en onderbouwde waarde, op basis van foto's van uw auto.",
    bevat: [
      "Alles uit het online rapport",
      "Beoordeling op basis van uw foto's",
      "Advertenties en veilingresultaten met bron",
      "Handmatige waardebepaling door een ervaren autowaardespecialist",
    ],
    ondertekend: false, // niet door een beëdigd taxateur
    letop: `Voor uw verzekeraar of de Belastingdienst, en bij ${LOCATIE_NODIG}, kiest u een taxatie op locatie door een beëdigd taxateur.`,
  },
  {
    id: "fysiek",
    naam: "Taxatie op locatie",
    prijs: prijsTekst(OP_LOCATIE_VANAF_EX, { vanaf: true }),
    ex: OP_LOCATIE_VANAF_EX,
    vanaf: true,
    levertijd: "Afspraak bij u in de buurt",
    voorWie: "Uw auto is bijzonder, of u wilt een expert die hem echt ziet.",
    bevat: [
      "Inspectie door een taxateur",
      "Foto's en volledige onderbouwing",
      "Geschikt voor verzekering en WEV",
    ],
    ondertekend: true,
  },
];

/** Wat de bezoeker nu kan kiezen. PRODUCTEN blijft volledig, omdat lopende dossiers er ook naar verwijzen. */
export const AANBOD: Product[] = PRODUCTEN.filter((p) => p.id !== "uitgebreid" || UITGEBREID_TE_KOOP);
