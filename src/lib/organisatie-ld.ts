import { PRODUCTEN } from "@/lib/producten";
import { BASIS } from "@/lib/ai-crawlers";

/**
 * Structured data voor de hele site: wie we zijn (Organization), de website zelf (WebSite) en wat we leveren
 * met prijzen (OfferCatalog). Prijzen exclusief btw, met valueAddedTaxIncluded: false.
 * Bij de overdracht naar Motorvoertuigentaxaties Nederland legalName, adres en btw-nummer aanpassen
 * (gelijk met de voorwaarden en de footer).
 */
const PAD: Record<string, string> = {
  gratis: "/dagwaarde-rapport",
  basis: "/waarderapport",
  uitgebreid: "/uitgebreid-waarderapport",
  fysiek: "/taxatie/fysiek",
};

export const organisatieLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASIS}/#organisatie`,
      name: "AutoWaardeRapport",
      legalName: "Oude Luttikhuys BV",
      url: BASIS,
      logo: `${BASIS}/logo/autowaarderapport-horizontaal.svg`,
      email: "info@autowaarderapport.nl",
      telephone: "+31614991488",
      vatID: "NL814032400B02",
      address: { "@type": "PostalAddress", streetAddress: "Blekerstraat 174", postalCode: "7513 DZ", addressLocality: "Enschede", addressCountry: "NL" },
      areaServed: { "@type": "Country", name: "Nederland" },
      knowsAbout: ["Dagwaarde auto", "Waarderapport auto", "Autotaxatie", "Oldtimer taxatie", "Youngtimer WEV-taxatie", "BPM-taxatie bij import", "Camper taxatie"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Waarderapporten en taxaties",
        itemListElement: PRODUCTEN.map((p) => ({
          "@type": "Offer",
          url: `${BASIS}${PAD[p.id]}`,
          itemOffered: { "@type": "Service", name: p.naam, description: `${p.voorWie} ${p.bevat.join(", ")}.`, areaServed: "NL" },
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            priceCurrency: "EUR",
            valueAddedTaxIncluded: false,
            ...(p.ex === undefined ? { price: 0 } : p.vanaf ? { minPrice: p.ex } : { price: p.ex }),
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BASIS}/#website`,
      url: BASIS,
      name: "AutoWaardeRapport",
      inLanguage: "nl-NL",
      publisher: { "@id": `${BASIS}/#organisatie` },
    },
  ],
};
