import sitemap from "@/app/sitemap";
import { GENERATIES, merken, naam, pad, SEGMENTEN, zichtbareSegmenten } from "@/lib/modellen";
import { BERICHTEN } from "@/lib/nieuws";
import { PAGINAS, TAXATIE_PAGINAS } from "@/lib/paginas";
import { AANBOD } from "@/lib/producten";
import { prijsTekst, TARIEFLIJST } from "@/lib/tarieven";
import { taxatiePaginas } from "@/lib/taxatiePaginas";
import { ACTIEVE_TAXATEURS } from "@/lib/taxateurs";
import { BASIS, mdUrl } from "@/lib/markdown";
import { bijUitgebreid } from "@/lib/aanbod";

/** Alle openbare, indexeerbare paden: precies wat in de sitemap staat. Alleen daarvan maken we Markdown. */
export async function publiekePaden(): Promise<Set<string>> {
  const items = await sitemap();
  return new Set(items.map((i) => new URL(i.url).pathname.replace(/\/$/, "") || "/"));
}

type Link = { titel: string; pad: string; toelichting?: string };
type Groep = { kop: string; links: Link[] };

/** De pagina's voor llms.txt, gegroepeerd en met een leesbare titel. Alleen paden die ook in de sitemap staan. */
export async function llmsGroepen(): Promise<Groep[]> {
  const publiek = await publiekePaden();
  const alleenPubliek = (links: Link[]) => links.filter((l) => publiek.has(l.pad));

  const rapporten = PAGINAS.filter((p) => ["dagwaarde-rapport", "waarderapport", "uitgebreid-waarderapport"].includes(p.pad));
  const overig = PAGINAS.filter((p) => !rapporten.includes(p));
  const situaties = taxatiePaginas.filter((p) => !p.slug.startsWith("/taxatie/op-locatie/"));
  const regio = taxatiePaginas.filter((p) => p.slug.startsWith("/taxatie/op-locatie/"));

  const groepen: Groep[] = [
    {
      kop: "Rapporten en taxaties",
      links: [
        { titel: "Homepage: wat is uw auto waard?", pad: "/" },
        ...rapporten.map((p) => ({ titel: p.titel, pad: `/${p.pad}`, toelichting: p.beschrijving })),
        ...situaties.map((p) => ({ titel: p.h1, pad: p.slug, toelichting: p.excerpt })),
        ...TAXATIE_PAGINAS.map((p) => ({ titel: p.titel, pad: `/${p.pad}`, toelichting: p.beschrijving })),
        { titel: "Foto's maken voor een taxatie", pad: "/fotos-voor-taxatie" },
        { titel: "Voorbereiden op een taxatie: checklist met documenten", pad: "/voorbereiding-taxatie" },
      ],
    },
    {
      kop: "Taxatie op locatie per provincie",
      links: regio.map((p) => ({ titel: p.h1, pad: p.slug, toelichting: p.excerpt })),
    },
    {
      kop: "Fiscaal en uitleg",
      links: [
        ...overig.map((p) => ({ titel: p.titel, pad: `/${p.pad}`, toelichting: p.beschrijving })),
        { titel: "Veelgestelde vragen", pad: "/veelgestelde-vragen" },
      ],
    },
    {
      kop: "Over ons",
      links: ACTIEVE_TAXATEURS.map((t) => ({ titel: t.naam, pad: `/taxateurs/${t.id}`, toelichting: t.intro })),
    },
    {
      kop: "Dagwaarde per model: overzichten",
      links: [
        { titel: "Dagwaarde per model", pad: "/dagwaarde" },
        { titel: "Klassiekers", pad: "/klassiekers" },
        ...zichtbareSegmenten().map((k) => ({ titel: SEGMENTEN[k].titel, pad: `/dagwaarde/${SEGMENTEN[k].slug}`, toelichting: SEGMENTEN[k].intro })),
        ...[...merken()].map(([slug, gens]) => ({ titel: `Dagwaarde ${gens[0].merk}`, pad: `/dagwaarde/${slug}` })),
      ],
    },
    {
      kop: "Dagwaarde per model: modelpagina's",
      links: GENERATIES.map((g) => ({ titel: `${naam(g)} (${g.vanaf}-${g.tot})`, pad: `/dagwaarde/${pad(g).join("/")}`, toelichting: g.kenmerk })),
    },
    {
      kop: "Nieuws",
      links: [...BERICHTEN].sort((a, b) => b.datum.localeCompare(a.datum)).map((b) => ({ titel: b.titel, pad: `/nieuws/${b.slug}`, toelichting: b.excerpt })),
    },
  ];

  return groepen.map((g) => ({ ...g, links: dedup(alleenPubliek(g.links)) })).filter((g) => g.links.length > 0);
}

function dedup(links: Link[]): Link[] {
  const gezien = new Set<string>();
  return links.filter((l) => (gezien.has(l.pad) ? false : (gezien.add(l.pad), true)));
}

/** Vaste feiten bovenaan llms.txt: wie we zijn, wat we leveren en wat het kost. */
export function llmsKop(): string {
  const producten = AANBOD.map((p) => `- ${p.naam}: ${p.prijs}. ${p.levertijd}. ${p.voorWie}${p.id === "uitgebreid" ? " Beoordeeld door een ervaren autowaardespecialist, geen taxatie door een beëdigd taxateur." : p.ondertekend ? " Ondertekend door een beëdigd taxateur." : " Indicatief, niet ondertekend."}`);
  const tarieven = TARIEFLIJST.map((t) => `- ${t.soort}: ${t.ex === null ? "op aanvraag" : prijsTekst(t.ex)}`);
  return [
    "# AutoWaardeRapport",
    "",
    "> AutoWaardeRapport (autowaarderapport.nl) levert waarderapporten en taxaties van auto's, oldtimers, youngtimers, campers en motoren in Nederland. Op kenteken: van een gratis autorapport met RDW-gegevens tot een ondertekend taxatierapport voor verzekeraar of Belastingdienst (WEV). " +
      "Taxaties op locatie" +
      " worden verzorgd door de beëdigde taxateurs van Motorvoertuigentaxaties Nederland.",
    "",
    "Alle pagina's zijn ook als Markdown beschikbaar: zet .md achter de URL (de homepage is /index.md). Bedragen staan vermeld exclusief en inclusief 21% btw.",
    "",
    "## Rapporten en prijzen",
    "",
    ...producten,
    "",
    "## Taxatie op locatie, tarieven per voertuig",
    "",
    ...tarieven,
    "",
    "## Contact",
    "",
    `- Website: ${BASIS}`,
    "- E-mail: info@autowaarderapport.nl",
    "- WhatsApp: +31 6 14991488",
    "- Werkgebied: heel Nederland",
  ].join("\n");
}

export function llmsRegel(l: Link): string {
  const t = l.toelichting ? `: ${l.toelichting.replace(/\s+/g, " ").trim()}` : "";
  return `- [${l.titel}](${mdUrl(l.pad)})${t}`;
}
