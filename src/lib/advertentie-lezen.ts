import "server-only";

/**
 * Leest een schermafbeelding van een advertentie uit met Claude (Anthropic API).
 * Alleen actief als ANTHROPIC_API_KEY in Vercel staat. De taxateur controleert de uitkomst altijd.
 */
const BASIS = process.env.ANTHROPIC_API_BASIS || "https://api.anthropic.com";
const MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";

export type Gelezen = {
  omschrijving?: string;
  bron?: string;
  bouwjaar?: string;
  km?: string;
  prijs?: string;
  url?: string;
};

export const advertentieLezenActief = () => !!process.env.ANTHROPIC_API_KEY;

const UITLEZEN = {
  name: "advertentie",
  description: "Gegevens uit een advertentie of veilingresultaat van een auto.",
  input_schema: {
    type: "object",
    properties: {
      omschrijving: { type: "string", description: "Merk, model en uitvoering, met carrosserie en transmissie als die vermeld staan. Kort, in het Nederlands. Bijvoorbeeld: Porsche 911 Carrera 3.2 coupé, handgeschakeld (G50)." },
      bron: { type: "string", description: "Naam van de website, bijvoorbeeld AutoScout24, Mobile.de, Marktplaats, Gaspedaal, AutoTrack of Bring a Trailer." },
      bouwjaar: { type: "string", description: "Bouwjaar of jaar van eerste registratie, vier cijfers." },
      km: { type: "string", description: "Kilometerstand als geheel getal in kilometers, zonder punten. Staat er mijlen, reken om naar kilometers (x 1,609) en rond af." },
      prijs: { type: "string", description: "Vraagprijs of verkoopprijs als geheel getal in euro, zonder punten. Staat de prijs in een andere munt, geef dan het bedrag met de munt erachter, bijvoorbeeld 45000 USD." },
      url: { type: "string", description: "Het webadres van de advertentie als dat volledig in beeld staat, anders leeg." },
    },
    required: [],
  },
} as const;

const schoonGetal = (s?: string) => {
  if (!s) return undefined;
  if (/[a-z]{3}/i.test(s)) return s.trim(); // andere munt: laat zien zoals gelezen
  const d = s.replace(/\D/g, "");
  return d || undefined;
};

export async function leesAdvertentie(afbeelding: Buffer, type: string): Promise<Gelezen | null> {
  const sleutel = process.env.ANTHROPIC_API_KEY;
  if (!sleutel) return null;
  try {
    const res = await fetch(`${BASIS}/v1/messages`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": sleutel, "anthropic-version": "2023-06-01" },
      signal: AbortSignal.timeout(45_000),
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 600,
        tools: [UITLEZEN],
        tool_choice: { type: "tool", name: "advertentie" },
        messages: [
          {
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: type, data: afbeelding.toString("base64") } },
              {
                type: "text",
                text: "Dit is een schermafbeelding van een advertentie of veilingresultaat van een auto. Lees de gegevens uit. Vul alleen in wat echt in beeld staat; laat een veld weg als je het niet zeker ziet.",
              },
            ],
          },
        ],
      }),
    });
    if (!res.ok) {
      console.error("[advertentie-lezen] status", res.status, (await res.text()).slice(0, 300));
      return null;
    }
    const j = (await res.json()) as { content?: { type: string; input?: Record<string, string> }[] };
    const g = j.content?.find((c) => c.type === "tool_use")?.input;
    if (!g) return null;
    const jaar = g.bouwjaar?.match(/(19|20)\d{2}/)?.[0];
    return {
      omschrijving: g.omschrijving?.trim() || undefined,
      bron: g.bron?.trim() || undefined,
      bouwjaar: jaar,
      km: schoonGetal(g.km),
      prijs: schoonGetal(g.prijs),
      url: g.url?.startsWith("http") ? g.url.trim() : undefined,
    };
  } catch (e) {
    console.error("[advertentie-lezen] mislukt", e instanceof Error ? e.message : e);
    return null;
  }
}
