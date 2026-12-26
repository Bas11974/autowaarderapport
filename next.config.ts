import type { NextConfig } from "next";
import { UITGEBREID_TE_KOOP } from "./src/lib/aanbod";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  serverExternalPackages: ["@react-pdf/renderer"],
  // Persoonlijke links uit de mail van het gratis autorapport: niet indexeren, geen referrer, niet cachen.
  async headers() {
    const prive = [
      { key: "X-Robots-Tag", value: "noindex, nofollow" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "Cache-Control", value: "private, no-store" },
    ];
    // Basisbeveiliging voor alle pagina's: niet in een frame van een andere site, geen MIME-gokken, beperkte referrer.
    const overal = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=(), payment=(self)" },
    ];
    return [
      { source: "/:pad*", headers: overal },
      // Pagina's met een persoonlijke link of klantgegevens: niet indexeren, niet cachen, geen referrer.
      { source: "/rapport/:token*", headers: prive },
      { source: "/bestellen/:token*", headers: prive },
      { source: "/afspraak/:token*", headers: prive },
      { source: "/dossier/:token*", headers: prive },
      { source: "/beheer/:pad*", headers: prive },
    ];
  },
  // autotaxatieportaal.nl is het domein voor professionals: altijd naar het portaal.
  async redirects() {
    return [
      // Tijdelijk (307): het uitgebreid waarderapport is nu niet te bestellen, zie src/lib/aanbod.ts.
      ...(UITGEBREID_TE_KOOP ? [] : [{ source: "/uitgebreid-waarderapport", destination: "/taxatie/fysiek", permanent: false }]),
      // De vergelijker is vervallen; de pagina "Over ons" van Motorvoertuigentaxaties Nederland komt ervoor in de plaats.
      { source: "/taxateurs-vergelijken", destination: "/taxateurs/mtn", permanent: true },
      // De oude BPM-pagina is opgegaan in de uitgebreidere pagina over BPM bij import.
      { source: "/taxatie/bpm", destination: "/taxatie/bpm-import", permanent: true },
      { source: "/over-ons", destination: "/taxateurs/mtn", permanent: false },
      // Dubbele pagina voor de eerste Fiat Ducato samengevoegd (18-12-2026).
      { source: "/dagwaarde/fiat/ducato/280-290", destination: "/dagwaarde/fiat/ducato/eerste-generatie", permanent: true },
      {
        source: "/:pad*",
        has: [{ type: "host", value: "(www\\.)?autotaxatieportaal\\.nl" }],
        destination: "https://autowaarderapport.nl/portaal",
        permanent: true,
      },
    ];
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
