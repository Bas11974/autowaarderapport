import "server-only";

/**
 * Haalt één advertentiepagina op als de taxateur de link plakt, en leest de gegevens die de site zelf
 * publiceert voor linkvoorbeelden (Open Graph) en zoekmachines (JSON-LD). Alleen bekende advertentiesites,
 * alleen op verzoek van de taxateur, met een eerlijke User-Agent. Blokkeert een site het verzoek, dan stoppen we.
 */
export const TOEGESTANE_SITES = [
  "autoscout24.nl", "autoscout24.de", "autoscout24.be", "autoscout24.com", "autoscout24.it", "autoscout24.fr", "autoscout24.at", "autoscout24.es",
  "mobile.de", "marktplaats.nl", "gaspedaal.nl", "autotrack.nl", "autokopen.nl", "bringatrailer.com", "2dehands.be", "classic-trader.com", "autowereld.nl",
];

export type Opgehaald = {
  omschrijving?: string;
  bron?: string;
  bouwjaar?: string;
  km?: string;
  prijs?: string;
  afbeelding?: string;
};

export function toegestaneLink(link: string): URL | null {
  try {
    const u = new URL(link.trim());
    if (u.protocol !== "https:") return null;
    const host = u.hostname.toLowerCase().replace(/^www\./, "").replace(/^suchen\./, "");
    return TOEGESTANE_SITES.some((s) => host === s || host.endsWith(`.${s}`)) ? u : null;
  } catch {
    return null;
  }
}

const BRONNAAM: [RegExp, string][] = [
  [/autoscout24/, "AutoScout24"], [/mobile\.de/, "Mobile.de"], [/marktplaats/, "Marktplaats"], [/gaspedaal/, "Gaspedaal"],
  [/autotrack/, "AutoTrack"], [/autokopen/, "Autokopen.nl"], [/bringatrailer/, "Bring a Trailer"], [/2dehands/, "2dehands"], [/classic-trader/, "Classic Trader"], [/autowereld/, "AutoWereld"],
];

const ontsnap = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&euro;/g, "€").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));

function meta(html: string, naam: string): string | undefined {
  const re = new RegExp(`<meta[^>]+(?:property|name)=["']${naam}["'][^>]*>`, "i");
  const tag = html.match(re)?.[0];
  const c = tag?.match(/content=["']([^"']*)["']/i)?.[1];
  return c ? ontsnap(c).trim() : undefined;
}

type Ld = Record<string, unknown>;
function jsonLd(html: string): Ld[] {
  const uit: Ld[] = [];
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const j = JSON.parse(m[1].trim());
      const plat = (x: unknown): void => {
        if (Array.isArray(x)) x.forEach(plat);
        else if (x && typeof x === "object") {
          uit.push(x as Ld);
          const g = (x as Ld)["@graph"];
          if (g) plat(g);
          const item = (x as Ld).itemOffered ?? (x as Ld).mainEntity;
          if (item) plat(item);
        }
      };
      plat(j);
    } catch {
      /* ongeldige JSON-LD overslaan */
    }
  }
  return uit;
}

const tekst = (v: unknown): string | undefined =>
  typeof v === "string" ? v : typeof v === "number" ? String(v) : v && typeof v === "object" && "value" in v ? tekst((v as Ld).value) : undefined;

const cijfers = (s?: string) => {
  const d = s?.replace(/[.,](\d{3})/g, "$1").match(/\d{3,7}/)?.[0];
  return d && Number(d) > 0 ? d : undefined;
};

/** Gegevens uit losse tekst, zoals een titel of beschrijving: "€ 18.950", "112.400 km", "EZ 03/1986". */
export function uitTekst(t: string): Omit<Opgehaald, "omschrijving" | "bron" | "afbeelding"> {
  const prijs = t.match(/(?:€|EUR)\s?([\d.,]{3,})|([\d.,]{3,})\s?(?:€|EUR|euro)/i);
  const km = t.match(/([\d.,]{1,9})\s?km\b/i);
  const mijl = t.match(/([\d.,]{1,9})\s?(k)?\s?(?:miles|mi\b|meilen)/i);
  const jaar = t.match(/^\s*((?:19|20)\d{2})\s+[A-Z]/) ?? t.match(/(?:EZ|bouwjaar|erstzulassung|eerste toelating|bj\.?|year)\D{0,12}(?:\d{1,2}[/-])?((?:19|20)\d{2})/i) ?? t.match(/\b\d{1,2}\/((?:19|20)\d{2})\b/);
  return {
    prijs: cijfers(prijs?.[1] ?? prijs?.[2]),
    km: km
      ? km[1].replace(/\D/g, "") || undefined
      : mijl
        ? String(Math.round(Number(mijl[1].replace(/\D/g, "")) * (mijl[2] ? 1000 : 1) * 1.609)) || undefined
        : undefined,
    bouwjaar: jaar?.[1],
  };
}

export async function haalAdvertentieOp(link: string): Promise<{ ok: true; gegevens: Opgehaald } | { ok: false; melding: string }> {
  const u = toegestaneLink(link);
  if (!u) return { ok: false, melding: "Deze site staat niet in de lijst met advertentiesites." };
  let html: string;
  try {
    const res = await fetch(u, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; AutoWaardeRapport/1.0; +https://autowaarderapport.nl)",
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "nl-NL,nl;q=0.9,de;q=0.8,en;q=0.7",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(12_000),
      cache: "no-store",
    });
    if (!res.ok) {
      console.info("[advertentie] geweigerd", u.hostname, res.status);
      return { ok: false, melding: `${u.hostname.replace(/^www\./, "")} gaf de pagina niet vrij (status ${res.status}). Plak een schermafbeelding en vul de gegevens zelf in.` };
    }
    html = (await res.text()).slice(0, 3_000_000);
  } catch (e) {
    console.info("[advertentie] mislukt", u.hostname, e instanceof Error ? e.message : e);
    return { ok: false, melding: "De advertentie kon niet worden opgehaald. Plak een schermafbeelding en vul de gegevens zelf in." };
  }

  return { ok: true, gegevens: leesAdvertentieHtml(html, u.hostname) };
}

/**
 * Gegevens uit de zichtbare tekst van de pagina, aan de hand van labels zoals "Kilometerstand 310.000 km"
 * en "Erstzulassung 05/2011". Vangnet voor sites (zoals AutoScout24) die bouwjaar en tellerstand niet
 * in de metadata zetten.
 */
export function uitLabels(html: string): { km?: string; bouwjaar?: string; prijs?: string } {
  const t = ontsnap(
    html
      .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<[^>]+>/g, " | "),
  ).replace(/\s+/g, " ");
  const kmLabel = /(?:Kilometerstand|Tellerstand|Laufleistung|Kilometrage|Kilométrage|Chilometraggio|Mileage|Kilometer)[\s|:]{0,20}([\d.,\s]{1,11})\s?km\b/i;
  const jaarLabel = /(?:Erstzulassung|Eerste toelating|Eerste inschrijving|Datum eerste toelating|Bouwjaar|Baujahr|First registration|Première immatriculation|Immatricolazione|Matriculación|Year)[\s|:]{0,20}(?:\d{1,2}[/.-]|[A-Za-zéû]{3,10}\.?\s)?((?:19|20)\d{2})\b/i;
  const km = t.match(kmLabel)?.[1].replace(/\D/g, "");
  const prijs = t.match(/(?:Prijs|Preis|Price|Prix|Prezzo)[\s|:]{0,20}€\s?([\d.]{3,})(?![\d,])/i)?.[1].replace(/\D/g, "");
  return { km: km && Number(km) > 0 && Number(km) < 3_000_000 ? km : undefined, bouwjaar: t.match(jaarLabel)?.[1], prijs };
}

/** Gegevens uit de html van een advertentiepagina (los te testen). */
export function leesAdvertentieHtml(html: string, hostname: string): Opgehaald {
  const bron = BRONNAAM.find(([re]) => re.test(hostname))?.[1];
  const ld = jsonLd(html);
  const auto = ld.find((x) => /Car|Vehicle|Motorcycle/i.test(String(x["@type"]))) ?? ld.find((x) => /Product|Offer/i.test(String(x["@type"])));
  const aanbod = (auto?.offers && (Array.isArray(auto.offers) ? auto.offers[0] : auto.offers)) as Ld | undefined;

  const titel = meta(html, "og:title") ?? (auto?.name as string | undefined) ?? html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1];
  const beschrijving = meta(html, "og:description") ?? meta(html, "description") ?? "";
  const losse = uitTekst(`${titel ?? ""} ${beschrijving}`);

  const kmLd = tekst(auto?.mileageFromOdometer);
  const eenheid = auto?.mileageFromOdometer && typeof auto.mileageFromOdometer === "object" ? String((auto.mileageFromOdometer as Ld).unitCode ?? "") : "";
  const labels = uitLabels(html);
  let km = cijfers(kmLd) ?? losse.km ?? labels.km;
  if (km && /SMI|mi/i.test(eenheid)) km = String(Math.round(Number(km) * 1.609));

  const jaarLd = [auto?.vehicleModelDate, auto?.productionDate, auto?.dateVehicleFirstRegistered, auto?.modelDate].map(tekst).find(Boolean);
  const prijsLd = tekst(aanbod?.price) ?? tekst((aanbod?.priceSpecification as Ld | undefined)?.price);
  const munt = tekst(aanbod?.priceCurrency);
  const prijs = prijsLd ? cijfers(prijsLd.replace(/\.\d{1,2}$/, "")) : (losse.prijs ?? labels.prijs);

  const afb = meta(html, "og:image") ?? (Array.isArray(auto?.image) ? tekst(auto?.image[0]) : tekst(auto?.image));
  // AutoScout24 zet in og:title alleen "Land Rover für € 8.990"; de kop van de pagina is dan beter.
  const kop = ontsnap(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, " ") ?? "").replace(/\s+/g, " ").trim();
  const omschrijving = (kop && (!titel || /\b(für|voor|for|pour|per)\s*€/i.test(titel)) ? kop : titel)
    ?.replace(/\s*[|–-]\s*(AutoScout24|mobile\.de|Marktplaats|Gaspedaal|AutoTrack|Autokopen\.nl|Bring a Trailer|AutoWereld)[^|]*$/i, "")
    .replace(/\s*-\s*Occasion te koop op AutoWereld\.nl$/i, "")
    .replace(/\s+(?:19|20)\d{2}\s+(?:Benzine|Diesel|Elektrisch|Hybride|LPG|CNG)$/i, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

  return {
    omschrijving: omschrijving || undefined,
    bron,
    bouwjaar: jaarLd?.match(/(19|20)\d{2}/)?.[0] ?? losse.bouwjaar ?? labels.bouwjaar,
    km,
    prijs: prijs && munt && munt !== "EUR" ? `${prijs} ${munt}` : prijs,
    afbeelding: afb?.startsWith("https://") ? afb : undefined,
  };
}

/** Advertentiefoto downloaden (alleen https, alleen afbeeldingen, maximaal 4 MB). */
export async function haalAfbeeldingOp(url: string): Promise<{ data: Buffer; type: string } | null> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(12_000), headers: { "User-Agent": "Mozilla/5.0 (compatible; AutoWaardeRapport/1.0; +https://autowaarderapport.nl)" } });
    const type = (res.headers.get("content-type") ?? "").split(";")[0];
    if (!res.ok || !["image/jpeg", "image/png", "image/webp"].includes(type)) return null;
    const data = Buffer.from(await res.arrayBuffer());
    return data.length <= 4 * 1024 * 1024 ? { data, type } : null;
  } catch {
    return null;
  }
}
