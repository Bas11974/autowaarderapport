import { NextResponse, type NextRequest } from "next/server";
import { GENERATIES, pad } from "@/lib/modellen";
import { vrijgavedatum } from "@/lib/publicatie";
import { ACTIEVE_TAXATEURS } from "@/lib/taxateurs";
import { BRON_HEADER, isAiBot, isPrive, padZonderMd, wilMarkdown } from "@/lib/ai-crawlers";

/**
 * Modelpagina's komen per batch vrij voor zoekmachines (zie publicatie.ts).
 * Een pagina die nog niet aan de beurt is, is wel te bezoeken, maar krijgt "noindex".
 * Dit gebeurt hier, op het moment van het bezoek, omdat de pagina's zelf vooraf worden opgebouwd.
 */
const BATCH = new Map(GENERATIES.map((g) => [`/dagwaarde/${pad(g).join("/")}`, g.batch]));

/** Pagina's van inactieve taxateurs (de vervallen vergelijker) geven een echte 410: de pagina is bewust weg. */
const WEG = `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Deze pagina bestaat niet meer | AutoWaardeRapport</title></head><body style="font-family:system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1.25rem;line-height:1.5"><h1>Deze pagina bestaat niet meer</h1><p>Vraag een dagwaarde of waarderapport aan op de <a href="/">homepage</a>, of lees meer <a href="/taxateurs/mtn">over ons</a>.</p></body></html>`;
const ACTIEF = new Set(ACTIEVE_TAXATEURS.map((t) => `/taxateurs/${t.id}`));

/** Interne doorverwijzing naar de Markdown-versie (src/app/md). De URL in de adresbalk blijft gelijk. */
function naarMarkdown(request: NextRequest, pad: string, via: "url" | "negotiatie") {
  const doel = request.nextUrl.clone();
  doel.pathname = pad === "/" ? "/md" : `/md${pad}`;
  const headers = new Headers(request.headers);
  headers.set("x-awr-via", via);
  const res = NextResponse.rewrite(doel, { request: { headers } });
  // Alleen de aparte .md-URL is noindex. Op de gewone URL zou noindex tegen OAI-SearchBot en PerplexityBot zeggen dat de pagina zelf niet getoond mag worden.
  if (via === "url") res.headers.set("X-Robots-Tag", "noindex");
  return res;
}

export function proxy(request: NextRequest) {
  const p = request.nextUrl.pathname.replace(/\/$/, "");

  // Markdown-versies voor AI-crawlers. De markdown-route haalt zelf de html op; dat verzoek laten we gewoon door.
  const isBron = request.headers.has(BRON_HEADER);
  if (!isBron && p.endsWith(".md")) {
    const doel = padZonderMd(p);
    if (isPrive(doel)) return NextResponse.next();
    return naarMarkdown(request, doel, "url");
  }
  if (p.startsWith("/taxateurs/") && p !== "/taxateurs/review-bevestigen" && !ACTIEF.has(p)) {
    return new NextResponse(WEG, { status: 410, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } });
  }
  const batch = BATCH.get(p);
  const vrijgegeven = batch === undefined || ((vrij) => !!vrij && vrij <= new Date())(vrijgavedatum(batch));

  // AI-crawlers en clients die om text/markdown vragen, krijgen op dezelfde URL de Markdown-versie.
  // Googlebot en Bingbot staan niet in de lijst: zij krijgen altijd dezelfde html als bezoekers.
  if (!isBron && vrijgegeven && !isPrive(p || "/") && (isAiBot(request.headers.get("user-agent")) || wilMarkdown(request.headers.get("accept")))) {
    return naarMarkdown(request, p || "/", "negotiatie");
  }

  if (vrijgegeven) return NextResponse.next();
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, follow");
  return res;
}

/**
 * De proxy draait alleen waar het nodig is. Gewone bezoekers komen hem alleen tegen op modelpagina's en taxateurpagina's
 * (zoals voorheen); de regels voor AI-crawlers gaan pas af bij een .md-URL, een AI-user-agent of Accept: text/markdown.
 * Alles moet hier letterlijk staan, zonder variabelen (Next leest de matcher bij het bouwen); houd hem gelijk met AI_BOTS in src/lib/ai-crawlers.ts.
 */
export const config = {
  matcher: [
    "/dagwaarde/:merk/:rest+",
    "/taxateurs/:id",
    "/((?!_next/|api/).+\\.md)",
    {
      source: "/((?!_next/|api/|md/|beheer|dossier/|boeken/|inloggen|rapport/|bestellen/|afspraak/|favicon|icon|apple-icon|logo/|llms|robots\\.txt|sitemap\\.xml|.*\\.(?:png|jpe?g|webp|svg|ico|gif|txt|xml|woff2?|css|js|pdf)$).*)",
      has: [{ type: "header", key: "user-agent", value: ".*(GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|Claude-SearchBot|PerplexityBot|Perplexity-User|MistralAI-User|DuckAssistBot|meta-externalagent|meta-externalfetcher|cohere-ai).*" }],
    },
    { source: "/((?!_next/|api/|md/|beheer|dossier/|boeken/|inloggen|rapport/|bestellen/|afspraak/|favicon|icon|apple-icon|logo/|llms|robots\\.txt|sitemap\\.xml|.*\\.(?:png|jpe?g|webp|svg|ico|gif|txt|xml|woff2?|css|js|pdf)$).*)", has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }] },
  ],
};
