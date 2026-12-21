import { NodeHtmlMarkdown } from "node-html-markdown";
import { parse } from "node-html-parser";

/**
 * Markdown-versies van de pagina's, voor AI-crawlers en AI-assistenten.
 *
 * Uitgangspunt (zie de PR "AI-crawlers"): de Markdown bevat precies dezelfde inhoud als de pagina die een bezoeker ziet,
 * alleen zonder opmaak, navigatie, afbeeldingen en scripts. Daarom maken we hem uit de gerenderde html van de pagina
 * zelf, en niet uit een aparte tekst. Zo kan de inhoud nooit uit elkaar lopen.
 */

import { BASIS, BRON_HEADER } from "@/lib/ai-crawlers";

export { BASIS, BRON_HEADER, isPrive, mdUrl } from "@/lib/ai-crawlers";

const nhm = new NodeHtmlMarkdown(
  {
    bulletMarker: "-",
    keepDataImages: false,
    ignore: ["script", "style", "noscript", "svg", "figure", "img", "picture", "video", "iframe", "form", "button", "input", "select", "textarea", "dialog"],
    maxConsecutiveNewlines: 2,
  },
);

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

function meta(html: string, naam: string): string | undefined {
  const m =
    html.match(new RegExp(`<meta[^>]+name="${naam}"[^>]+content="([^"]*)"`, "i")) ??
    html.match(new RegExp(`<meta[^>]+content="([^"]*)"[^>]+name="${naam}"`, "i"));
  return m ? decode(m[1]) : undefined;
}

/**
 * Prijzen staan in de html twee keer (excl. en incl. btw); de bezoeker kiest met de btw-schakelaar welke hij ziet.
 * In Markdown zetten we ze allebei uitdrukkelijk neer, zodat een AI nooit een kaal bedrag zonder btw-vermelding citeert.
 */
function prijzenUitschrijven(html: string): string {
  const tekst = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return html.replace(
    /<span class="p-excl">([\s\S]*?)<\/span>\s*<span class="p-incl">([\s\S]*?)<\/span>/g,
    (_, excl: string, inclusief: string) => {
      const e = tekst(excl);
      const i = tekst(inclusief).replace(/^vanaf /, "");
      // Kopjes zonder bedrag ("excl. btw" / "incl. btw") worden "excl. btw / incl. btw".
      if (!/\d/.test(e)) return `${e} / ${i}`;
      // Bedragen zonder label (bijvoorbeeld de spoedprijs) krijgen het label alsnog.
      const el = /btw/.test(e) ? e : `${e} excl. btw`;
      const il = /btw/.test(i) ? i : `${i} incl. btw`;
      return `${el} (${il})`;
    },
  );
}

/**
 * Delen die Next later doorstreamt (Suspense, bijvoorbeeld marktprijzen en RDW-aantallen) staan in de html niet op hun
 * plek, maar onderaan in <div hidden id="S:n">, met een plaatshouder <template id="B:n"> in de pagina. Die zetten we
 * terug op hun plek, zodat de Markdown alles bevat wat een bezoeker ziet.
 */
function streamsInvoegen(html: string): string {
  if (!html.includes('<div hidden id="S:')) return html;
  const delen = new Map<string, string>();
  for (const el of parse(html).querySelectorAll("div[hidden]")) {
    const id = el.getAttribute("id");
    if (id?.startsWith("S:")) delen.set(id.slice(2), el.innerHTML);
  }
  let uit = html;
  // Gestreamde delen kunnen zelf weer plaatshouders bevatten.
  for (let ronde = 0; ronde < 5 && uit.includes('<template id="B:'); ronde++) {
    uit = uit.replace(/<!--\$\?--><template id="B:(\d+)"><\/template>([\s\S]*?)<!--\/\$-->/g, (blok, n: string) => delen.get(n) ?? blok);
  }
  return uit;
}

export type MarkdownPagina = { titel?: string; beschrijving?: string; markdown: string };

/** Zet de html van een pagina om naar Markdown: alleen de hoofdinhoud (<main>), met titel, beschrijving en bron-URL. */
export function htmlNaarMarkdown(html: string, pad: string): MarkdownPagina {
  html = streamsInvoegen(html);
  const titel = html.match(/<title>([^<]*)<\/title>/i)?.[1];
  const beschrijving = meta(html, "description");

  const start = html.search(/<main[\s>]/i);
  const eind = html.lastIndexOf("</main>");
  let inhoud = start >= 0 && eind > start ? html.slice(start, eind + 7) : html;

  inhoud = inhoud
    .replace(/<!--[\s\S]*?-->/g, "")
    // Relatieve links absoluut maken: de Markdown wordt los van de site gelezen.
    .replace(/href="\/(?!\/)/g, `href="${BASIS}/`)
    // Blokken die in de opmaak naast elkaar staan, mogen in platte tekst niet aan elkaar plakken ("RapportBinnen 3 werkdagen").
    .replace(/<\/(div|p|span|small|strong|summary|h[1-6])>(?=\S)/g, "</$1> ")
    .replace(/([^\s>])(<(?:span|div|p)\b[^>]*class="[^"]*\bblock\b)/g, "$1 · $2");
  inhoud = prijzenUitschrijven(inhoud);

  let md = nhm.translate(inhoud);
  md = md
    // Lege links en links zonder tekst (bijvoorbeeld rond een weggelaten afbeelding) opruimen.
    .replace(/\[\s*\]\([^)]*\)/g, "")
    // Het pijltje van uitklapbare vragen is opmaak.
    .replace(/^›\s*/gm, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  const kop = [
    "---",
    titel ? `title: ${JSON.stringify(decode(titel))}` : undefined,
    beschrijving ? `description: ${JSON.stringify(beschrijving)}` : undefined,
    `url: ${BASIS}${pad === "/" ? "" : pad}`,
    "bron: AutoWaardeRapport (autowaarderapport.nl)",
    "prijzen: alle bedragen staan vermeld exclusief en inclusief 21% btw",
    "---",
  ]
    .filter(Boolean)
    .join("\n");

  return { titel: titel ? decode(titel) : undefined, beschrijving, markdown: `${kop}\n\n${md}\n` };
}

/** Haalt de gewone html-pagina op bij de eigen site (de proxy herkent de header en stuurt geen Markdown terug). */
export async function haalHtml(origin: string, pad: string): Promise<Response> {
  return fetch(`${origin}${pad}`, {
    headers: { [BRON_HEADER]: "1", "user-agent": "AutoWaardeRapport-Markdown/1.0", accept: "text/html" },
    cache: "no-store",
    redirect: "manual",
  });
}

export const MD_HEADERS = {
  "Content-Type": "text/markdown; charset=utf-8",
  // Een dag in de cache van Vercel, daarna een week oude versie leveren terwijl een nieuwe wordt gemaakt.
  "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
  // De Markdown is een andere weergave van dezelfde pagina; zoekmachines indexeren de html.
  "X-Robots-Tag": "noindex",
};
