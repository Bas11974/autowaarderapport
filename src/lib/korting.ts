import "server-only";
import { createHash } from "node:crypto";
import type { Dossier } from "@/lib/opslag";

/**
 * Testkortingscode: het online waarderapport kost dan € 0,01, zodat de hele betaalstroom live te testen is.
 * De code zelf staat niet in de broncode, alleen de SHA-256-hash. Andere code: vervang de hash.
 * Uitzetten zonder codewijziging: zet KORTINGSCODE_UIT=ja in Vercel en deploy opnieuw.
 */
const TESTCODE_HASH = "d4aabdb3eb4ae072062efad8af82ee85db33b09b2c2169b868781b24ab392823";
const TESTPRIJS = 0.01;

/** De prijs met deze code (incl. btw), of null als de code niet geldig is voor dit product. */
export function prijsMetCode(code: string, product: Dossier["product"]): number | null {
  if (process.env.KORTINGSCODE_UIT === "ja" || product !== "basis") return null;
  const schoon = code.toUpperCase().replace(/\s/g, "").slice(0, 40);
  return createHash("sha256").update(schoon).digest("hex") === TESTCODE_HASH ? TESTPRIJS : null;
}
