import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  serverExternalPackages: ["@react-pdf/renderer"],
  // autotaxatieportaal.nl is het domein voor professionals: altijd naar het portaal.
  async redirects() {
    return [
      // De vergelijker is vervallen; de pagina "Over ons" van Motorvoertuigentaxaties Nederland komt ervoor in de plaats.
      { source: "/taxateurs-vergelijken", destination: "/taxateurs/mtn", permanent: true },
      // De oude BPM-pagina is opgegaan in de uitgebreidere pagina over BPM bij import.
      { source: "/taxatie/bpm", destination: "/taxatie/bpm-import", permanent: true },
      { source: "/over-ons", destination: "/taxateurs/mtn", permanent: false },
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
