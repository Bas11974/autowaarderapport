/**
 * Lichte hulpfuncties voor AI-crawlers, zonder afhankelijkheden: deze worden ook in de proxy gebruikt.
 * De omzetting naar Markdown zelf staat in markdown.ts.
 */

export const BASIS = "https://autowaarderapport.nl";

/** Header waarmee de markdown-route zijn eigen pagina ophaalt; de proxy laat zo'n verzoek ongemoeid. */
export const BRON_HEADER = "x-awr-markdown";

/**
 * AI-crawlers en AI-assistenten die de Markdown-versie krijgen op de gewone URL.
 * Bewust NIET: Googlebot en Bingbot. Die krijgen altijd dezelfde html als bezoekers (Google AI Overviews en Copilot
 * gebruiken die gewone crawl). Lijst bijhouden met de documentatie van de aanbieders.
 * Let op: dezelfde lijst staat als regex in de matcher van src/proxy.ts (die moet daar letterlijk staan).
 */
export const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "MistralAI-User",
  "DuckAssistBot",
  "meta-externalagent",
  "meta-externalfetcher",
  "cohere-ai",
];

const AI_BOT_REGEX = new RegExp(AI_BOTS.map((b) => b.replace(/[-]/g, "\\-")).join("|"), "i");

export function isAiBot(userAgent: string | null): boolean {
  return !!userAgent && AI_BOT_REGEX.test(userAgent);
}

export function wilMarkdown(accept: string | null): boolean {
  return !!accept && /text\/markdown/i.test(accept);
}

/** Paden die nooit als Markdown worden aangeboden: persoonlijk, technisch of achter een inlog. */
const PRIVE = [
  "/md",
  "/api",
  "/_next",
  "/beheer",
  "/dossier",
  "/boeken",
  "/inloggen",
  "/rapport",
  "/bestellen",
  "/afspraak",
  "/portaal/overzicht",
  "/mijn-garage/overzicht",
];

export function isPrive(pad: string): boolean {
  return PRIVE.some((p) => pad === p || pad.startsWith(`${p}/`));
}

/** /taxatie/oldtimer.md → /taxatie/oldtimer, /index.md → / */
export function padZonderMd(pad: string): string {
  const zonder = pad.replace(/\.md$/, "");
  return zonder === "/index" || zonder === "" ? "/" : zonder;
}

/** /taxatie/oldtimer → https://autowaarderapport.nl/taxatie/oldtimer.md, / → https://autowaarderapport.nl/index.md */
export function mdUrl(pad: string): string {
  return `${BASIS}${pad === "/" || pad === "" ? "/index" : pad}.md`;
}
