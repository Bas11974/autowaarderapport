import "server-only";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Koppelt een inloglink aan de browser waarin hij is aangevraagd.
 * Opent iemand de link in diezelfde browser, dan logt hij direct in (zonder tweede klik).
 * Een virusscanner of een andere browser heeft dit cookie niet en krijgt de knop te zien,
 * zodat de eenmalige link niet ongemerkt wordt opgebruikt.
 */
const COOKIE = "awr_inlogbrowser";
const MINUTEN = 30;
const kenmerk = (geheim: string) => createHash("sha256").update(`inlogbrowser:${geheim}`).digest("base64url").slice(0, 32);

/** Zet het cookie en geeft het kenmerk terug dat in de link komt. */
export async function koppelBrowser(): Promise<string> {
  const c = await cookies();
  const bestaand = c.get(COOKIE)?.value;
  const geheim = bestaand && /^[\w-]{32}$/.test(bestaand) ? bestaand : randomBytes(24).toString("base64url");
  c.set(COOKIE, geheim, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: MINUTEN * 60 });
  return kenmerk(geheim);
}

/** Klopt het kenmerk in de link met het cookie van deze browser? */
export async function isZelfdeBrowser(uitLink: string | undefined): Promise<boolean> {
  if (!uitLink || !/^[\w-]{32}$/.test(uitLink)) return false;
  const geheim = (await cookies()).get(COOKIE)?.value;
  if (!geheim) return false;
  const a = Buffer.from(kenmerk(geheim));
  const b = Buffer.from(uitLink);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function wisBrowserKoppeling() {
  (await cookies()).delete(COOKIE);
}
