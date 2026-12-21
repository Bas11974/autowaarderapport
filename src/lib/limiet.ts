import "server-only";
import { headers } from "next/headers";

/**
 * Eenvoudige snelheidsbegrenzing tegen misbruik (bots die formulieren of de kentekenopzoeking volspammen).
 * Per serverinstantie in het geheugen: geen waterdichte grens, wel een flinke drempel voor geautomatiseerde aanvallen.
 * Vercel Firewall (rate limiting per IP) is de stevigere aanvulling.
 */
const g = globalThis as unknown as { __awrLimiet?: Map<string, number[]> };
const emmers = (): Map<string, number[]> => (g.__awrLimiet ??= new Map<string, number[]>());

/** True als de actie mag; false als de grens voor deze sleutel binnen het venster is bereikt. */
export function binnenLimiet(sleutel: string, max: number, vensterSec: number): boolean {
  const nu = Date.now();
  const m = emmers();
  const tijden = (m.get(sleutel) ?? []).filter((t) => nu - t < vensterSec * 1000);
  if (tijden.length >= max) {
    m.set(sleutel, tijden);
    return false;
  }
  tijden.push(nu);
  m.set(sleutel, tijden);
  if (m.size > 20_000) for (const [k, v] of m) if (!v.length || nu - v[v.length - 1] > 3_600_000) m.delete(k);
  return true;
}

/** IP-adres van de bezoeker (Vercel zet x-forwarded-for). */
export async function bezoekerIp(req?: Request): Promise<string> {
  const h = req ? req.headers : await headers();
  return (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "onbekend";
}
