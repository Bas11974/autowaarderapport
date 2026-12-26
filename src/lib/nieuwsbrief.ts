import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";

export type Frequentie = "week" | "maand";

/** De tekst die de bezoeker zag toen hij voor de nieuwsbrief koos. Bij een wijziging van de tekst in NieuwsbriefKeuze ook hier aanpassen. */
export const TOESTEMMING_TEKST = "Nieuws over autowaarde, bijtelling en de youngtimerregeling. Met de nieuwste berichten van onze site. Afmelden kan in elke mail.";

const geheim = () => process.env.CRON_SECRET ?? process.env.SUPABASE_SECRET_KEY ?? "lokaal";

/** Token voor de afmeldlink, zodat niemand een ander kan afmelden. */
export function afmeldToken(email: string) {
  return createHmac("sha256", geheim()).update(email.trim().toLowerCase()).digest("base64url").slice(0, 32);
}

export function klopt(email: string, token: string) {
  const a = Buffer.from(afmeldToken(email));
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function afmeldUrl(email: string) {
  return `https://autowaarderapport.nl/api/nieuwsbrief/afmelden?e=${encodeURIComponent(email)}&t=${afmeldToken(email)}`;
}

/**
 * Meldt aan of past de frequentie aan. Werkt ook als de kolom frequentie nog niet bestaat
 * (supabase/002_nieuwsbrief.sql nog niet gedraaid): dan slaan we alleen het adres op.
 */
export async function aanmelden(client: SupabaseClient, email: string, bron: string, frequentie: Frequentie = "week") {
  const adres = email.trim().toLowerCase();
  // Bewijs van toestemming (art. 7 lid 1 AVG): wanneer, waar en met welke tekst. Kolommen uit supabase/019_toestemming.sql.
  const bewijs = { toestemming_op: new Date().toISOString(), toestemming_tekst: `${TOESTEMMING_TEKST} Frequentie: ${frequentie}.` };
  const { error: e0 } = await client.from("nieuwsbrief").upsert({ email: adres, bron, frequentie, ...bewijs });
  if (!e0) return true;
  console.warn("[nieuwsbrief] opslaan met toestemmingsbewijs mislukt (draai 019_toestemming.sql):", e0.message);
  const { error } = await client.from("nieuwsbrief").upsert({ email: adres, bron, frequentie });
  if (error) {
    console.warn("[nieuwsbrief] opslaan met frequentie mislukt, zonder geprobeerd:", error.message);
    const { error: e2 } = await client.from("nieuwsbrief").upsert({ email: adres, bron });
    if (e2) console.error("[nieuwsbrief] opslaan mislukt", e2.message);
    return !e2;
  }
  return true;
}
