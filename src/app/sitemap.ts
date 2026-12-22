import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { GENERATIES, merken, pad, SEGMENTEN, zichtbareSegmenten } from "@/lib/modellen";
import { BERICHTEN } from "@/lib/nieuws";
import { MODELINFO } from "@/lib/modelinfo";
import { PAGINAS, TAXATIE_PAGINAS } from "@/lib/paginas";
import { taxatiePaginas } from "@/lib/taxatiePaginas";
import { vrijgavedatum } from "@/lib/publicatie";
import { ACTIEVE_TAXATEURS, GECONTROLEERD } from "@/lib/taxateurs";

const BASIS = "https://autowaarderapport.nl";

/**
 * Modelpagina's komen per batch in de sitemap, op hun echte vrijgavedatum; nieuws op de publicatiedatum.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const nu = new Date();
  const vast = ["", "/dagwaarde", "/klassiekers", "/nieuws", "/veelgestelde-vragen", "/fotos-voor-taxatie", "/voorbereiding-taxatie", ...PAGINAS.map((p) => `/${p.pad}`), ...TAXATIE_PAGINAS.map((p) => `/${p.pad}`), ...taxatiePaginas.map((p) => p.slug)];
  const uniek = [...new Set(vast)];
  const items: MetadataRoute.Sitemap = uniek.map((u) => ({ url: `${BASIS}${u}` }));
  for (const t of ACTIEVE_TAXATEURS) items.push({ url: `${BASIS}/taxateurs/${t.id}`, lastModified: new Date(`${GECONTROLEERD}T12:00:00Z`) });
  for (const [slug] of merken()) items.push({ url: `${BASIS}/dagwaarde/${slug}` });
  for (const k of zichtbareSegmenten()) items.push({ url: `${BASIS}/dagwaarde/${SEGMENTEN[k].slug}` });
  for (const g of GENERATIES) {
    const d = vrijgavedatum(g.batch);
    const p = pad(g).join("/");
    const bijgewerkt = MODELINFO[p]?.bijgewerkt ? new Date(`${MODELINFO[p].bijgewerkt}T07:00:00+01:00`) : null;
    if (d && d <= nu) items.push({ url: `${BASIS}/dagwaarde/${p}`, lastModified: bijgewerkt && bijgewerkt > d ? bijgewerkt : d });
  }
  for (const b of BERICHTEN) {
    const d = new Date(`${b.datum}T07:00:00+01:00`);
    if (d <= nu) items.push({ url: `${BASIS}/nieuws/${b.slug}`, lastModified: d });
  }
  return items;
}
