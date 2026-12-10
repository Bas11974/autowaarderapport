import "server-only";

/**
 * Koppeling met de Marktwaarde-API van autokopen.nl (documentatie versie 1.0).
 * POST https://autokopen.nl/api/v1/markt/waarde met kenteken en kilometerstand.
 * De marktwaarde is de verwachte vraagprijs bij een autobedrijf, inclusief btw (geen inruil- of handelswaarde).
 *
 * De sleutel staat in de omgevingsvariabele AUTOKOPEN_KEY (in Vercel, nooit in de code).
 * Limieten (standaard): 30 per minuut, 500 per dag, 150 merk-modelcombinaties per dag.
 * Stuur nooit persoonsgegevens mee, ook niet in "kenmerk".
 */
const URL_API = "https://autokopen.nl/api/v1/markt/waarde";
const USER_AGENT = "AutoWaardeRapport-waardebepaling/1.0";

export type Marktwaarde = {
  waarde: number; // vraagprijs bij een autobedrijf, incl. btw
  nauwkeurigheid: 1 | 2 | 3 | 4;
  label: string;
  courantheid: number | null; // 0 (traag) tot 5 (snel)
  inkoopNorm: number | null; // geschatte inkoopwaarde, alleen als dat met autokopen is afgesproken
  voertuig: { merk: string; model: string | null; bouwjaar: number; brandstof: string | null; modelHerkend: boolean };
  waarschuwingen: string[];
};

export type Uitkomst =
  | { status: "waarde"; marktwaarde: Marktwaarde }
  | { status: "geen_waarde"; waarschuwingen: string[] } // te weinig vergelijkbaar aanbod
  | { status: "onbekend" } // 404: kenteken niet bij de RDW of geen auto
  | { status: "fout"; reden: string }; // sleutel, limiet, storing: val terug op het eigen model

export const marktwaardeBeschikbaar = () => Boolean(process.env.AUTOKOPEN_KEY);

export async function vraagMarktwaarde(kenteken: string, kilometerstand: number, kenmerk: string): Promise<Uitkomst> {
  const key = process.env.AUTOKOPEN_KEY;
  if (!key) return { status: "fout", reden: "geen AUTOKOPEN_KEY" };
  let res: Response;
  try {
    res = await fetch(URL_API, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "User-Agent": USER_AGENT },
      body: JSON.stringify({ kenteken, kilometerstand: Math.max(0, Math.min(2_000_000, Math.round(kilometerstand))), kenmerk }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
  } catch (e) {
    return { status: "fout", reden: e instanceof Error ? e.message : "netwerkfout" };
  }
  if (res.status === 404) return { status: "onbekend" };
  if (!res.ok) {
    const code = await res
      .json()
      .then((j: { code?: string }) => j.code)
      .catch(() => undefined);
    return { status: "fout", reden: `${res.status}${code ? ` ${code}` : ""}` };
  }
  const a = (await res.json().catch(() => null)) as {
    voertuig?: { merk?: string; model?: string | null; bouwjaar?: number; brandstof?: string | null; model_herkend?: boolean };
    marktwaarde?: { waarde?: number; nauwkeurigheid?: number; nauwkeurigheid_label?: string; inkoop_norm?: number | null } | null;
    courantheid?: { klasse?: number } | null;
    waarschuwingen?: string[];
  } | null;
  if (!a) return { status: "fout", reden: "geen geldige JSON" };
  const waarschuwingen = Array.isArray(a.waarschuwingen) ? a.waarschuwingen : [];
  const mw = a.marktwaarde;
  if (!mw || typeof mw.waarde !== "number" || mw.waarde <= 0) return { status: "geen_waarde", waarschuwingen };
  const n = Math.min(4, Math.max(1, Math.round(mw.nauwkeurigheid ?? 1))) as 1 | 2 | 3 | 4;
  return {
    status: "waarde",
    marktwaarde: {
      waarde: Math.round(mw.waarde),
      nauwkeurigheid: n,
      label: mw.nauwkeurigheid_label ?? ["", "Indicatief", "Redelijk nauwkeurig", "Nauwkeurig", "Zeer nauwkeurig"][n],
      courantheid: typeof a.courantheid?.klasse === "number" ? a.courantheid.klasse : null,
      inkoopNorm: typeof mw.inkoop_norm === "number" && mw.inkoop_norm > 0 ? Math.round(mw.inkoop_norm) : null,
      voertuig: {
        merk: a.voertuig?.merk ?? "",
        model: a.voertuig?.model ?? null,
        bouwjaar: a.voertuig?.bouwjaar ?? 0,
        brandstof: a.voertuig?.brandstof ?? null,
        modelHerkend: a.voertuig?.model_herkend !== false,
      },
      waarschuwingen,
    },
  };
}
