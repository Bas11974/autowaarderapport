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

/** Modelnamen van meer dan één woord; die mogen niet worden afgekapt tot het eerste woord. */
const MEERDERE_WOORDEN = [
  "range rover sport", "range rover evoque", "range rover velar", "range rover",
  "land cruiser", "grand cherokee", "grand vitara", "grand c-max", "grand scenic", "grand espace", "grand c4 picasso", "grand c4 spacetourer",
  "new beetle", "golf plus", "golf sportsvan", "id. buzz", "c4 picasso", "c4 cactus", "xsara picasso", "zafira tourer", "meriva", "e-pace", "f-pace",
];

/**
 * Advertentiesites zoeken op de modelnaam ("Spider"), niet op de uitvoering ("Spider 2.0 Veloce").
 * Modelnamen van meer woorden ("Range Rover Sport", "Land Cruiser", "Model 3") blijven heel.
 */
export function zoekModel(model: string): string {
  const schoon = model.trim().replace(/\s+/g, " ");
  const klein = schoon.toLowerCase();
  const hit = MEERDERE_WOORDEN.find((m) => klein === m || klein.startsWith(`${m} `));
  if (hit) return schoon.slice(0, hit.length);
  const woorden = schoon.split(" ");
  if (/^model$/i.test(woorden[0]) && woorden[1]) return `${woorden[0]} ${woorden[1]}`;
  return woorden[0] ?? schoon;
}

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
    // Merkcategorie + model als zoekterm, bouwjaren en prijsvolgorde als filter achter het #.
    link: ({ merk, model, van, tot }) => {
      const f = [van && `constructionYearFrom:${van}`, tot && `constructionYearTo:${tot}`, "sortBy:PRICE", "sortOrder:INCREASING"].filter(Boolean);
      return `https://www.marktplaats.nl/l/auto-s/${slug(merk)}/q/${q(model).replace(/%20/g, "+")}/#${f.join("|")}`;
    },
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
