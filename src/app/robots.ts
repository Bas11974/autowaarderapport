import type { MetadataRoute } from "next";

// Persoonlijke en technische pagina's blijven buiten de zoekmachines.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/beheer", "/dossier/", "/boeken/", "/inloggen", "/portaal/overzicht", "/mijn-garage/overzicht"],
    },
    sitemap: "https://autowaarderapport.nl/sitemap.xml",
    host: "https://autowaarderapport.nl",
  };
}
