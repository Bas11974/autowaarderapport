import { NextResponse, type NextRequest } from "next/server";
import { GENERATIES, pad } from "@/lib/modellen";
import { vrijgavedatum } from "@/lib/publicatie";
import { ACTIEVE_TAXATEURS } from "@/lib/taxateurs";

/**
 * Modelpagina's komen per batch vrij voor zoekmachines (zie publicatie.ts).
 * Een pagina die nog niet aan de beurt is, is wel te bezoeken, maar krijgt "noindex".
 * Dit gebeurt hier, op het moment van het bezoek, omdat de pagina's zelf vooraf worden opgebouwd.
 */
const BATCH = new Map(GENERATIES.map((g) => [`/dagwaarde/${pad(g).join("/")}`, g.batch]));

/** Pagina's van inactieve taxateurs (de vervallen vergelijker) geven een echte 410: de pagina is bewust weg. */
const WEG = `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Deze pagina bestaat niet meer | AutoWaardeRapport</title></head><body style="font-family:system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1.25rem;line-height:1.5"><h1>Deze pagina bestaat niet meer</h1><p>Vraag een dagwaarde of waarderapport aan op de <a href="/">homepage</a>, of lees meer <a href="/taxateurs/mtn">over ons</a>.</p></body></html>`;
const ACTIEF = new Set(ACTIEVE_TAXATEURS.map((t) => `/taxateurs/${t.id}`));

export function proxy(request: NextRequest) {
  const p = request.nextUrl.pathname.replace(/\/$/, "");
  if (p.startsWith("/taxateurs/") && p !== "/taxateurs/review-bevestigen" && !ACTIEF.has(p)) {
    return new NextResponse(WEG, { status: 410, headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } });
  }
  const batch = BATCH.get(p);
  if (batch === undefined) return NextResponse.next();
  const vrij = vrijgavedatum(batch);
  if (vrij && vrij <= new Date()) return NextResponse.next();
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, follow");
  return res;
}

export const config = { matcher: ["/dagwaarde/:merk/:rest+", "/taxateurs/:id"] };
