import type { NextConfig } from "next";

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
    return [
      { source: "/rapport/:token*", headers: prive },
      { source: "/bestellen/:token*", headers: prive },
    ];
  },
  // autotaxatieportaal.nl is het domein voor professionals: altijd naar het portaal.
  async redirects() {
    return [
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
