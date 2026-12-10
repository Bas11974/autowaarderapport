/**
 * Sites waarop de taxateur vergelijkbare advertenties zoekt.
 * Een site toevoegen of aanpassen: voeg hieronder een regel toe of wijzig de link.
 * - naam: zoals hij in het rapport als bron verschijnt
 * - domeinen: om de bron automatisch te herkennen als de taxateur een advertentielink plakt
 * - link: bouwt de zoeklink op uit merk, model en bouwjaren
 */
export type Zoekopdracht = { merk: string; model: string; van?: number; tot?: number };

export type ZoekSite = {
  naam: string;
  land: string;
  domeinen: string[];
  link: (z: Zoekopdracht) => string;
};

/** "Mercedes-Benz" -> "mercedes-benz", "3-serie" -> "3-serie", "MX-5" -> "mx-5" */
export const slug = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const q = (t: string) => encodeURIComponent(t.trim());

export const ZOEKSITES: ZoekSite[] = [
  {
    naam: "AutoScout24",
    land: "Europa",
    domeinen: ["autoscout24."],
    link: ({ merk, model, van, tot }) => {
      const p = new URLSearchParams({ sort: "price", desc: "0", cy: "D,A,B,E,F,I,L,NL", atype: "C" });
      if (van) p.set("fregfrom", String(van));
      if (tot) p.set("fregto", String(tot));
      return `https://www.autoscout24.nl/lst/${slug(merk)}/${slug(model)}?${p}`;
    },
  },
  {
    naam: "Gaspedaal.nl",
    land: "NL",
    domeinen: ["gaspedaal.nl"],
    link: ({ merk, model, van, tot }) => {
      const p = new URLSearchParams();
      if (van) p.set("bmin", String(van));
      if (tot) p.set("bmax", String(tot));
      return `https://www.gaspedaal.nl/${slug(merk)}/${slug(model)}${p.size ? `?${p}` : ""}`;
    },
  },
  {
    naam: "Mobile.de",
    land: "DE",
    domeinen: ["mobile.de"],
    link: ({ merk, model }) => `https://suchen.mobile.de/auto/${slug(merk)}-${slug(model)}.html`,
  },
  {
    naam: "AutoTrack",
    land: "NL",
    domeinen: ["autotrack.nl"],
    link: ({ merk, model, van, tot }) => {
      const p = new URLSearchParams();
      if (van) p.set("minimumbouwjaar", String(van));
      if (tot) p.set("maximumbouwjaar", String(tot));
      return `https://www.autotrack.nl/aanbod/merk/${slug(merk)}/model/${slug(model)}${p.size ? `?${p}` : ""}`;
    },
  },
  {
    naam: "Marktplaats",
    land: "NL",
    domeinen: ["marktplaats.nl"],
    link: ({ merk, model }) => `https://www.marktplaats.nl/l/auto-s/q/${q(`${merk} ${model}`).replace(/%20/g, "+")}/`,
  },
];

/** Herkent de bron aan de hand van een geplakte advertentielink. */
export function bronVanLink(url: string): string | undefined {
  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return ZOEKSITES.find((s) => s.domeinen.some((d) => host.includes(d)))?.naam;
  } catch {
    return undefined;
  }
}
