/** Herkomst van een aanvraag. Gedeeld door browser en server; bevat geen persoonsgegevens. */
export type Bezoek = { verwijzer?: string; bron?: string; medium?: string; campagne?: string; klik?: string; landing?: string };
export type Herkomst = Bezoek & { kanaal: string };

const HOSTS: [RegExp, string][] = [
  [/(^|\.)business\.google\./, "Google Bedrijfsprofiel"],
  [/(^|\.)maps\.google\.|google\.[a-z.]+\/maps/, "Google Maps"],
  [/(^|\.)gemini\.google\./, "Gemini"],
  [/(^|\.)mail\.google\.|com\.google\.android\.gm$|outlook\.|(^|\.)live\.com$/, "E-mail"],
  [/(^|\.)google\.|googlequicksearchbox/, "Google"],
  [/(^|\.)copilot\./, "Copilot"],
  [/(^|\.)bing\.com$/, "Bing"],
  [/duckduckgo\.com$/, "DuckDuckGo"],
  [/ecosia\.org$/, "Ecosia"],
  [/(^|\.)yahoo\./, "Yahoo"],
  [/startpage\.com$/, "Startpage"],
  [/chatgpt\.com$|openai\.com$/, "ChatGPT"],
  [/perplexity\.ai$/, "Perplexity"],
  [/claude\.ai$/, "Claude"],
  [/instagram\.com$|com\.instagram/, "Instagram"],
  [/facebook\.com$|(^|\.)fb\.|com\.facebook/, "Facebook"],
  [/tiktok\.com$|musically/, "TikTok"],
  [/linkedin\.com$|(^|\.)lnkd\.in$|com\.linkedin/, "LinkedIn"],
  [/youtube\.com$|(^|\.)youtu\.be$/, "YouTube"],
  [/pinterest\./, "Pinterest"],
  [/(^|\.)(x|twitter)\.com$|^t\.co$/, "X"],
  [/whatsapp\.com$|(^|\.)wa\.me$|com\.whatsapp/, "WhatsApp"],
];
const BRONNEN: Record<string, string> = {
  google: "Google", bing: "Bing", instagram: "Instagram", insta: "Instagram", ig: "Instagram", facebook: "Facebook", fb: "Facebook", tiktok: "TikTok", linkedin: "LinkedIn",
  youtube: "YouTube", pinterest: "Pinterest", x: "X", twitter: "X", whatsapp: "WhatsApp", chatgpt: "ChatGPT", "chatgpt.com": "ChatGPT", perplexity: "Perplexity", nieuwsbrief: "Nieuwsbrief", newsletter: "Nieuwsbrief", email: "E-mail",
};

/** Leesbaar kanaal. Campagnelinks gaan voor op de verwijzende site, want apps geven vaak geen verwijzer door. */
export function kanaalVan(b: Bezoek): string {
  const bron = b.bron?.toLowerCase();
  const medium = b.medium?.toLowerCase() ?? "";
  const betaald = /^(cpc|ppc|paid|paid[_-]?social|paidsearch|display|ads?)$/.test(medium);
  if (b.klik === "gclid") return "Google Ads";
  if (b.klik === "msclkid") return "Microsoft Ads";
  if (bron) {
    if (bron === "google" && /^gbp|gmb|bedrijfsprofiel/i.test(b.campagne ?? "")) return "Google Bedrijfsprofiel";
    if (/^(gbp|gmb)$/.test(bron)) return "Google Bedrijfsprofiel";
    if (bron === "google" && betaald) return "Google Ads";
    const naam = BRONNEN[bron] ?? (medium === "email" ? `E-mail (${bron})` : bron);
    return betaald ? `${naam} (advertentie)` : naam;
  }
  if (b.verwijzer) return HOSTS.find(([re]) => re.test(b.verwijzer!))?.[1] ?? b.verwijzer.replace(/^www\./, "");
  return "Direct of onbekend";
}

const kort = (x: unknown, n = 80) => (typeof x === "string" && x.trim() ? x.trim().slice(0, n) : undefined);
/** Invoer uit de browser opschonen. Onbekende velden vallen weg. */
export function herkomstUit(x: unknown): Herkomst | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  const klik = kort(o.klik, 12);
  const b: Bezoek = { verwijzer: kort(o.verwijzer)?.toLowerCase(), bron: kort(o.bron, 40), medium: kort(o.medium, 40), campagne: kort(o.campagne), klik: klik && /^(gclid|msclkid)$/.test(klik) ? klik : undefined, landing: kort(o.landing, 160) };
  return { ...(JSON.parse(JSON.stringify(b)) as Bezoek), kanaal: kanaalVan(b) };
}
