import type { Metadata } from "next";

/** Standaardafbeelding (1200 x 630) voor links die op LinkedIn, WhatsApp of Facebook worden gedeeld. */
const DEELBEELD = { url: "/og/autowaarderapport.jpg", width: 1200, height: 630, alt: "AutoWaardeRapport: waarderapporten en autotaxaties op kenteken" };

/**
 * Canonical en deelgegevens voor één openbare pagina. Bewust per pagina en niet in de layout:
 * een canonical in de layout zou op elke pagina zonder eigen canonical naar de homepage wijzen.
 * `pad` begint met een slash; metadataBase in de layout maakt er een volledige URL van.
 */
export function deelMetadata(pad: string, titel: string, beschrijving: string): Pick<Metadata, "alternates" | "openGraph" | "twitter"> {
  return {
    alternates: { canonical: pad },
    openGraph: { title: titel, description: beschrijving, url: pad, siteName: "AutoWaardeRapport", locale: "nl_NL", type: "website", images: [DEELBEELD] },
    twitter: { card: "summary_large_image", images: [DEELBEELD.url] },
  };
}

/** Titel, beschrijving, canonical en deelgegevens in één keer. */
export function paginaMetadata(pad: string, titel: string, beschrijving: string): Metadata {
  return { title: titel, description: beschrijving, ...deelMetadata(pad, titel, beschrijving) };
}
