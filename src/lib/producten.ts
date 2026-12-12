import { euro, OP_LOCATIE_VANAF, UITGEBREID_INCL, UITGEBREID_SPOED_INCL } from "@/lib/tarieven";
import { GRATIS_NAAM, WAARDEMODEL_ACTIEF } from "./gratis-rapport";

export type ProductId = "gratis" | "basis" | "uitgebreid" | "fysiek";

export type Product = {
  id: ProductId;
  naam: string;
  prijs: string;
  levertijd: string;
  voorWie: string;
  bevat: string[];
  ondertekend: boolean;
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
    prijs: "€ 39",
    levertijd: "Binnen enkele minuten",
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
    prijs: euro(UITGEBREID_INCL),
    levertijd: `Binnen 3 werkdagen, spoed ${euro(UITGEBREID_SPOED_INCL)}`,
    voorWie: "U heeft een rapport nodig voor uw verzekeraar of de Belastingdienst.",
    bevat: [
      "Alles uit het online rapport",
      "Beoordeling op basis van uw foto's",
      "Advertenties en veilingresultaten met bron",
      "Ondertekend door een beëdigd taxateur",
    ],
    ondertekend: true,
  },
  {
    id: "fysiek",
    naam: "Taxatie op locatie",
    prijs: `Vanaf ${euro(OP_LOCATIE_VANAF)}`,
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
