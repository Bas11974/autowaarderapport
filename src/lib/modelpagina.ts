import { GENERATIES, naam, pad, RDW_ZOEK, slugify, type Generatie } from "./modellen";

/**
 * Zoekt bij een auto van de RDW (merk, handelsbenaming, bouwjaar) de bijpassende modelpagina op /dagwaarde.
 * Eerst via de RDW-zoekpatronen uit modellen.ts, anders op merk, modelnaam (heel woord) en bouwjaar.
 * Bij meer kandidaten wint de smalste bouwperiode. Geen zekere match: geen link.
 */
export function modelPagina(merk: string, model: string, bouwjaar?: number, brandstof?: string): { href: string; naam: string } | null {
  if (!merk || !model) return null;
  const merkSlug = slugify(merk);
  const rdwModel = model.toUpperCase().trim();
  const woorden = new Set(slugify(model).split("-"));
  const binnen = (g: Generatie, marge = 1) => bouwjaar === undefined || (bouwjaar >= g.vanaf - marge && bouwjaar <= g.tot + marge);

  const kandidaten = GENERATIES.filter((g) => {
    if (g.categorie !== "auto") return false;
    const sleutel = pad(g).join("/");
    const z = RDW_ZOEK[sleutel];
    if (z) {
      if (!(Array.isArray(z.merk) ? z.merk : [z.merk]).some((m) => slugify(m) === merkSlug)) return false;
      if (!new RegExp(z.patroon).test(rdwModel)) return false;
      // Alleen-elektrische pagina: alleen koppelen als de RDW de auto als elektrisch kent.
      if (z.elektrisch && !/elektr/i.test(brandstof ?? "")) return false;
      if (bouwjaar !== undefined && ((z.vanaf && bouwjaar < z.vanaf) || (z.tot && bouwjaar > z.tot))) return false;
      return binnen(g);
    }
    if (slugify(g.merk) !== merkSlug) return false;
    const modelWoorden = slugify(g.model).split("-").filter(Boolean);
    if (!modelWoorden.length || !modelWoorden.every((w) => woorden.has(w))) return false;
    return binnen(g);
  });
  if (!kandidaten.length) return null;
  kandidaten.sort((a, b) => a.tot - a.vanaf - (b.tot - b.vanaf));
  const g = kandidaten[0];
  return { href: `/dagwaarde/${pad(g).join("/")}`, naam: naam(g) };
}
