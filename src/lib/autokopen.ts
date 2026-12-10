import { cacheLife } from "next/cache";

/**
 * Actueel aanbod op autokopen.nl (eigen site). De zoekpagina publiceert het aantal, de laagste prijs
 * en de mediaanprijs als JSON-LD; die lezen we één keer per dag. Mislukt dat, dan gebruikt de pagina de momentopname.
 */
export type Aanbod = { aantal: number; mediaan?: number; url: string; datum: string };

const BASIS = "https://autokopen.nl";

export async function aanbodAutokopen(pad: string): Promise<Aanbod | null> {
  "use cache";
  cacheLife("days");
  const url = `${BASIS}${pad}`;
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; AutoWaardeRapport/1.0; +https://autowaarderapport.nl)", Accept: "text/html" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const html = await res.text();
    let aantal: number | undefined;
    let mediaan: number | undefined;
    for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        const j = JSON.parse(m[1]);
        if (j["@type"] === "CollectionPage" && typeof j.offers?.offerCount === "number") aantal = j.offers.offerCount;
        if (j["@type"] === "Dataset" && Array.isArray(j.variableMeasured)) {
          const v = j.variableMeasured.find((x: { name?: string }) => /mediaan/i.test(x.name ?? ""));
          if (typeof v?.value === "number") mediaan = v.value;
        }
      } catch {
        /* overslaan */
      }
    }
    if (aantal === undefined) {
      const h1 = html.match(/<h1[^>]*>[^<]*?([\d.]+)\s+te koop/i)?.[1];
      if (h1) aantal = Number(h1.replace(/\./g, ""));
    }
    return aantal === undefined ? null : { aantal, mediaan, url, datum: new Date().toISOString().slice(0, 10) };
  } catch {
    return null;
  }
}
